import mongoose from "mongoose";
import { mongoUri } from "../../config/config.service.js";

export const dbConnection = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log("DB Connected 😎");
  } catch (err) {
    console.error("DB Connection Error! 😓", err);
  }
};
