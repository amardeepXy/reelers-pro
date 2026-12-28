import { betterAuth, google } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import mongoose from "mongoose";
import { connectToDB } from "./db";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";

await connectToDB();
if (!mongoose.connection.db) {
  throw new Error("[AUTH.TS]: no mongodb db instance");
}

export const auth = betterAuth({
  database: mongodbAdapter(mongoose.connection.db),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    requireEmailVerification: true,
  },
  // socialProviders: {
  //   google: {
  //     enabled: true
  //   }
  // },
  plugins: [
    username({ minUsernameLength: 3, maxUsernameLength: 30 }),
    nextCookies(),
  ],
});
