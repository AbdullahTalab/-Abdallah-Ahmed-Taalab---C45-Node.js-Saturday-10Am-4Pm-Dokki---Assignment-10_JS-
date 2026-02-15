import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { userModel } from "../../DB/model/index.js";
import { SALT_ROUND, JWT_SECRET } from "../../config/config.service.js";
import { sendEmail } from "../../utils/email.js";

export const signupService = async (req, res, next) => {
  try {
    const { email, password, userName } = req.body;

    const userExist = await userModel.findOne({ email });
    if (userExist) {
      return next(
        new Error("Email already exists", { cause: { status: 409 } }),
      );
    }

    const hashedPassword = bcrypt.hashSync(password, SALT_ROUND);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpireTime = new Date(Date.now() + 5 * 60 * 1000);

    await userModel.create({
      userName,
      email,
      password: hashedPassword,
      otpCode: otp,
      otpExpireTime,
      profilePic: req.file?.path,
    });

    await sendEmail(email, otp);

    return res.status(201).json({
      success: true,
      message: "User registered, please check your email for OTP!",
    });
  } catch (error) {
    return next(new Error(error.message, { cause: { status: 500 } }));
  }
};

export const verifyOTPService = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const user = await userModel.findOne({ email });

    if (!user)
      return next(new Error("User not found", { cause: { status: 404 } }));
    if (user.isVerified)
      return res.status(200).json({ message: "Account already verified!" });

    if (new Date() > user.otpExpireTime)
      return next(new Error("OTP Expired!", { cause: { status: 400 } }));
    if (user.otpCode !== otp)
      return next(new Error("Invalid OTP code", { cause: { status: 400 } }));

    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpireTime = undefined;
    await user.save();

    return res
      .status(200)
      .json({ success: true, message: "Account verified successfully!" });
  } catch (error) {
    return next(new Error(error.message, { cause: { status: 500 } }));
  }
};

export const loginService = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return next(
        new Error("Invalid login credentials", { cause: { status: 404 } }),
      );
    }

    if (!user.isVerified) {
      return next(
        new Error("Please verify your email first", { cause: { status: 401 } }),
      );
    }

    const isPasswordMatch = bcrypt.compareSync(password, user.password);
    if (!isPasswordMatch) {
      return next(
        new Error("Invalid login credentials", { cause: { status: 401 } }),
      );
    }

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
    });
  } catch (error) {
    return next(new Error(error.message, { cause: { status: 500 } }));
  }
};
