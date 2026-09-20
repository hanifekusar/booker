import { Router } from "express";
import { addToWishlist, listWishlist, removeFromWishlist } from "../controllers/wishlist.controller";
import { requireAuth } from "../middleware/auth";
import { asyncHandler } from "../middleware/validate";

const router = Router();

router.use(requireAuth);
router.get("/", asyncHandler(listWishlist));
router.post("/:bookId", asyncHandler(addToWishlist));
router.delete("/:bookId", asyncHandler(removeFromWishlist));

export default router;
