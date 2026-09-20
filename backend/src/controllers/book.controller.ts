import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { ApiError } from "../middleware/errorHandler";
import { notifyWishlistersOfSale } from "../services/notification.service";

export const listBooksQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(12),
});

export const createBookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  image: z.string().min(1),
  category: z.string().min(1),
  stock: z.number().int().min(0).default(100),
});

export const updateBookSchema = z.object({
  title: z.string().min(1).optional(),
  author: z.string().min(1).optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  onSale: z.boolean().optional(),
  salePrice: z.number().positive().nullable().optional(),
  image: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  stock: z.number().int().min(0).optional(),
});

export async function listBooks(req: Request, res: Response) {
  const { search, category, page, pageSize } = req.query as unknown as z.infer<typeof listBooksQuerySchema>;

  const where = {
    ...(category ? { category } : {}),
    ...(search
      ? {
          OR: [
            { title: { contains: search, mode: "insensitive" as const } },
            { author: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [books, total] = await Promise.all([
    prisma.book.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: "desc" },
    }),
    prisma.book.count({ where }),
  ]);

  res.json({ books, total, page, pageSize });
}

export async function getCategories(_req: Request, res: Response) {
  const categories = await prisma.book.findMany({
    distinct: ["category"],
    select: { category: true },
    orderBy: { category: "asc" },
  });
  res.json({ categories: categories.map((c) => c.category) });
}

export async function getBook(req: Request, res: Response) {
  const book = await prisma.book.findUnique({ where: { id: req.params.id } });
  if (!book) {
    throw new ApiError(404, "Book not found");
  }
  res.json({ book });
}

export async function createBook(req: Request, res: Response) {
  const data = req.body as z.infer<typeof createBookSchema>;
  const book = await prisma.book.create({ data });
  res.status(201).json({ book });
}

export async function updateBook(req: Request, res: Response) {
  const data = req.body as z.infer<typeof updateBookSchema>;

  const existing = await prisma.book.findUnique({ where: { id: req.params.id } });
  if (!existing) {
    throw new ApiError(404, "Book not found");
  }

  const book = await prisma.book.update({ where: { id: req.params.id }, data });

  const justWentOnSale = data.onSale === true && !existing.onSale;
  let notified = 0;
  if (justWentOnSale) {
    notified = await notifyWishlistersOfSale(book);
  }

  res.json({ book, notified: justWentOnSale ? notified : undefined });
}

export async function deleteBook(req: Request, res: Response) {
  const existing = await prisma.book.findUnique({ where: { id: req.params.id } });
  if (!existing) {
    throw new ApiError(404, "Book not found");
  }
  await prisma.book.delete({ where: { id: req.params.id } });
  res.status(204).send();
}
