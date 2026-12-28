import { ApiError, withErrorHandler } from "@/lib/apiError";
import { apiResponse } from "@/lib/apiResponse";
import { auth } from "@/lib/auth";
import { getUploadAuthParams } from "@imagekit/next/server";
import { NextRequest } from "next/server";

export const GET = withErrorHandler(async (req: NextRequest) => {
  const session = await auth.api.getSession({ headers: req.headers });

  if (!session) throw new ApiError(401, "Sign in required");

  const uploadParams = getUploadAuthParams({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  });

  // Returning api Response
  return apiResponse(
    {
      ...uploadParams,
      publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
    },
    {
      message: "Successfully generated params",
      status: 200,
    },
  );
});
