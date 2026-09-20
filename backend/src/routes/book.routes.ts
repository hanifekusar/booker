import { Router } from "express";
import {
  createBook,
  createBookSchema,
  deleteBook,
  getBook,
  getCategories,
  listBooks,
  listBooksQuerySchema,
  updateBook,
  updateBookSchema,
} from "../controllers/book.controller";
import { requireAdmin, requireAuth } from "../middleware/auth";
import { asyncHandler, validateBody, validateQuery } from "../middleware/validate";

const router = Router();

router.get("/", validateQuery(listBooksQuerySchema), asyncHandler(listBooks));
router.get("/categories", asyncHandler(getCategories));
router.get("/:id", asyncHandler(getBook));
router.post("/", requireAuth, requireAdmin, validateBody(createBookSchema), asyncHandler(createBook));
router.patch("/:id", requireAuth, requireAdmin, validateBody(updateBookSchema), asyncHandler(updateBook));
router.delete("/:id", requireAuth, requireAdmin, asyncHandler(deleteBook));

export default router;
