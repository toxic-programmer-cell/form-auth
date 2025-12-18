import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, require: true },
    username: {
      type: String,
      require: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    phone: { type: String, require: true },
    password: { type: String, require: true },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
