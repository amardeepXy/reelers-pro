import { Video } from "@/features/video/model";
import { createVideoSchema } from "@/features/video/schema";
import { ApiError, withErrorHandler } from "@/lib/apiError";
import { apiResponse } from "@/lib/apiResponse";
import { auth } from "@/lib/auth";
import { connectToDB } from "@/lib/db";
import { NextRequest } from "next/server";
import { Types } from "mongoose";

export const GET = withErrorHandler(async function (req: NextRequest) {
  await connectToDB();

  const videos = await Video.find().sort({ createAt: -1 }).lean();

  return apiResponse(videos, { status: 200, message: "Video fetched" });
});

export const POST = withErrorHandler(async function (req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  });

  if (!session) throw new ApiError(401, "Sign in to upload videos");

  const body = await req.json();
  if (!body) throw new ApiError(400, "Video data is required");

  let videoData = createVideoSchema.parse(body);

  await connectToDB();

  const videoRes = await Video.create({
    ...videoData,
    owner: session.user.id,
  });

  return apiResponse(videoRes, {
    status: 201,
    message: "Video saved successfully",
  });
});
