import jwt from "jsonwebtoken";
import { userModel } from "../DB/model/index.js";

export const isAuth = async (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization || !authorization.startsWith("bearer")) {
      return next(
        new Error("Please login first (Token missing )", {
          cause: { status: 401 },
        }),
      );
    }

    const token = authorization.split("")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "saraha-secret-key",
    );

    const user = await userModel.findById(decoded.id);
    if (!user) {
      return next(
        new Error("User no longer exists", { cause: { status: 404 } }),
      );
    }
    req.user = user;
    next();
  } catch (error) {
    return next(
      new Error("Invalid or expired token ", { cause: { status: 401 } }),
    );
  }
};
