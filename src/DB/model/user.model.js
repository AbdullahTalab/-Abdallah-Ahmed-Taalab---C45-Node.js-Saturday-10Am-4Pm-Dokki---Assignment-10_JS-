import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    userName: {
      type: String,
      required: [true, "userName is required"],
      min: [2, "minimum length 2 characters"],
      max: [20, "maximum length 20 characters"],
      lowercase: true,
    },
    email: {
      type: String,
      unique: [true, "email must be unique"],
      required: [true, "email is required"],
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },

    otpCode: { type: String },
    otpExpireTime: { type: Date },
    isVerified: {
      type: Boolean,
      default: false,
    },

    publicKey: { type: String },
    privateKey: { type: String },

    profilePic: { type: String },
  },
  {
    timestamps: true,
  },
);

export const userModel = model("User", userSchema);
