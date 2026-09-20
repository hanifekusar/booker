import { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";

export const updateMeSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  notifyOnSale: z.boolean().optional(),
});

export async function updateMe(req: Request, res: Response) {
  const data = req.body as z.infer<typeof updateMeSchema>;

  const user = await prisma.user.update({
    where: { id: req.user!.sub },
    data,
  });

  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      notifyOnSale: user.notifyOnSale,
    },
  });
}
