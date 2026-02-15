import { Router } from "express";
import * as userService from "./user.service.js";

const router = Router();

router.get("/:id", async (req, res, next) => {
  try {
    const result = await userService.profile(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Profile Data Retrieved",
      result,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
