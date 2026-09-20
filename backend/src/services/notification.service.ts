import { Book } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { sendSaleNotificationEmail } from "../lib/mailer";

export async function notifyWishlistersOfSale(book: Book) {
  const interested = await prisma.wishlistItem.findMany({
    where: { bookId: book.id, user: { notifyOnSale: true } },
    include: { user: true },
  });

  await Promise.allSettled(
    interested.map((item) =>
      sendSaleNotificationEmail(item.user.email, item.user.name, {
        title: book.title,
        author: book.author,
        price: book.price,
        salePrice: book.salePrice,
      })
    )
  );

  return interested.length;
}
