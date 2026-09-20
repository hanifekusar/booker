import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { ApiError } from "../middleware/errorHandler";

export async function listWishlist(req: Request, res: Response) {
  const items = await prisma.wishlistItem.findMany({
    where: { userId: req.user!.sub },
    include: { book: true },
    orderBy: { createdAt: "desc" },
  });
  res.json({ items });
}

export async function addToWishlist(req: Request, res: Response) {
  const bookId = req.params.bookId;

  const book = await prisma.book.findUnique({ where: { id: bookId } });
  if (!book) {
    throw new ApiError(404, "Book not found");
  }

  const item = await prisma.wishlistItem.upsert({
    where: { userId_bookId: { userId: req.user!.sub, bookId } },
    create: { userId: req.user!.sub, bookId },
    update: {},
    include: { book: true },
  });

  res.status(201).json({ item });
}

export async function removeFromWishlist(req: Request, res: Response) {
  const bookId = req.params.bookId;
  await prisma.wishlistItem.deleteMany({ where: { userId: req.user!.sub, bookId } });
  res.status(204).send();
}
