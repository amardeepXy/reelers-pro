import { NextResponse } from "next/server";

export function apiResponse<T>(
  data: T,
  options?: {
    message?: string;
    status?: number;
  },
) {
  const status = options?.status ?? 200;
  const message = options?.message ?? "Success";

  return NextResponse.json(
    {
      status,
      message,
      data,
    },
    { status },
  );
}
