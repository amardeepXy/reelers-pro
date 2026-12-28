import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { ZodError } from "zod";

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: Record<string, string>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function handleApiError(err: unknown) {
  // Zod Validation Error
  if (err instanceof ZodError) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of err.issues) {
      const path = issue.path.join(".") || "body";
      fieldErrors[path] = issue.message;
    }

    return NextResponse.json(
      {
        success: false,
        message: "Validation Failed",
        errors: fieldErrors,
      },
      { status: 400 },
    );
  }

  // Malformed JSON in request body
  if (err instanceof SyntaxError) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON paylod",
      },
      {
        status: 400,
      },
    );
  }

  // Custom Errors
  if (err instanceof ApiError) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
        ...(err.errors && { errors: err.errors }),
        ...(process.env.NODE_ENV == "development" && { stack: err.stack }),
      },
      { status: err.statusCode },
    );
  }

  // Mongoose Validation Error
  if (err instanceof mongoose.Error.ValidationError) {
    const fieldErrors: Record<string, string> = {};

    for (const [field, error] of Object.entries(err.errors)) {
      fieldErrors[field] = error.message;
    }

    return NextResponse.json(
      {
        success: false,
        message: "Validation failed",
        errors: fieldErrors,
      },
      { status: 400 },
    );
  }

  // Mongoose Invalid Ojbect Id (CastError)

  if (err instanceof mongoose.Error.CastError) {
    console.log("INVALID OBJECT ID ERROR: CastError", err);
    return NextResponse.json(
      {
        success: false,
        message: `Invalid ${err.path}: ${err.value}`,
      },
      { status: 400 },
    );
  }

  // MongoDB duplicate key Error (e.g., unique email, username)
  if (
    typeof err == "object" &&
    err != null &&
    "code" in err &&
    (err as { code: number }).code == 11000
  ) {
    return NextResponse.json(
      {
        success: false,
        message: `A record with this value already exists`,
      },
      { status: 409 },
    );
  }

  // Fallback Error
  console.error("[API ERROR]:", err);
  return NextResponse.json(
    {
      success: false,
      message: "Internel server error",
    },
    { status: 500 },
  );
}

type RouteContext = { params?: Promise<Record<string, string | string[]>> };

type RouteHandler<T extends RouteContext = RouteContext> = (
  request: NextRequest,
  context: T,
) => Promise<NextResponse> | NextResponse;

// Async Wrapper
export function withErrorHandler<T extends RouteContext = RouteContext>(
  handler: RouteHandler<T>,
) {
  return async function (req: NextRequest, context: T) {
    try {
      return await handler(req, context);
    } catch (err) {
      return handleApiError(err);
    }
  };
}
