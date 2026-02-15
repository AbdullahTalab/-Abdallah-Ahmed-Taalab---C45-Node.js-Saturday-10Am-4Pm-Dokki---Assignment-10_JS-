import { Router } from "express";
import * as authService from "./auth.service.js";
import { upload } from "../../utils/multer.js";

const router = Router();

router.post("/signup", upload.single("profilePic"), authService.signupService);

router.post("/verify", authService.verifyOTPService);

router.post("/login", authService.loginService);

export default router;
