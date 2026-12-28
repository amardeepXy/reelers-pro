import { User } from "@/features/user/model";
import { createUserSchema } from "@/features/user/schema";
import { withErrorHandler } from "@/lib/apiError";
import { connectToDB } from "@/lib/db";
import { ApiError } from "@/lib/apiError";
import { NextRequest } from "next/server";
import { apiResponse } from "@/lib/apiResponse";

export const POST = withErrorHandler(async (req: NextRequest) => {
  const body = await req.json();
  const userData = createUserSchema.parse(body);

  await connectToDB();

  const existringUser = await User.findOne({
    $or: [{ email: userData.email }, { username: userData.username }],
  });

  if (existringUser) {
    console.log("Existing User: ", existringUser);
    throw new ApiError(409, "User with given username or email already exists");
  }

  const newUser = await User.create(userData);

  return apiResponse(newUser, {
    status: 201,
    message: "User created successfully",
  });
});
