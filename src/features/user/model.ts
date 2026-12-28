import bcrypt from "bcryptjs";
import { type Document, Model, Schema, model, models } from "mongoose";

export interface IUserModel extends Document {
  email: string;
  username: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUserModel>(
  {
    email: {
      type: String,
      unique: true,
      required: true,
    },
    username: {
      type: String,
      minLength: 3,
      unique: true,
      required: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next;
});

export const User: Model<IUserModel> =
  (models?.User as Model<IUserModel>) || model<IUserModel>("User", userSchema);
