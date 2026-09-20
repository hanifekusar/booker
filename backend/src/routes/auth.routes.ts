import { Router } from "express";
import {
  forgotPassword,
  forgotPasswordSchema,
  login,
  loginSchema,
  logout,
  me,
  register,
  registerSchema,
  resetPassword,
  resetPasswordSchema,
} from "../controllers/auth.controller";
import { requireAuth } from "../middleware/auth";
import { asyncHandler, validateBody } from "../middleware/validate";

const router = Router();

router.post("/register", validateBody(registerSchema), asyncHandler(register));
router.post("/login", validateBody(loginSchema), asyncHandler(login));
router.post("/logout", asyncHandler(logout));
router.get("/me", requireAuth, asyncHandler(me));
router.post("/forgot-password", validateBody(forgotPasswordSchema), asyncHandler(forgotPassword));
router.post("/reset-password", validateBody(resetPasswordSchema), asyncHandler(resetPassword));

export default router;
