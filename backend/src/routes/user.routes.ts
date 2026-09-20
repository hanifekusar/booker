import { Router } from "express";
import { updateMe, updateMeSchema } from "../controllers/user.controller";
import { requireAuth } from "../middleware/auth";
import { asyncHandler, validateBody } from "../middleware/validate";

const router = Router();

router.patch("/me", requireAuth, validateBody(updateMeSchema), asyncHandler(updateMe));

export default router;
