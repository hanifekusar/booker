import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const books = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    description: "A handbook of agile software craftsmanship.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=400",
    category: "Tech",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    description: "Your journey to mastery, 20th anniversary edition.",
    price: 39.95,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
    category: "Tech",
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    description: "A stunning blend of adventure and mysticism.",
    price: 25.0,
    image: "https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?auto=format&fit=crop&q=80&w=400",
    category: "Sci-Fi",
  },
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    description: "A lone astronaut must save the earth from disaster.",
    price: 28.5,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
    category: "Sci-Fi",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description: "An easy and proven way to build good habits.",
    price: 22.0,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
    category: "Self-Help",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    description: "A brief history of humankind.",
    price: 27.99,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=400",
    category: "History",
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description: "Bilbo Baggins' unexpected journey.",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1518744386442-91c9d3c5c76d?auto=format&fit=crop&q=80&w=400",
    category: "Fantasy",
  },
  {
    title: "Mistborn: The Final Empire",
    author: "Brandon Sanderson",
    description: "A heist story in a world where ash falls from the sky.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=400",
    category: "Fantasy",
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    description: "The big ideas behind reliable, scalable, and maintainable systems.",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=400",
    category: "Tech",
  },
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    description: "A shocking psychological thriller.",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
    category: "Thriller",
  },
];

async function main() {
  const adminPasswordHash = await bcrypt.hash("Admin123!", 10);
  const demoPasswordHash = await bcrypt.hash("Demo123!", 10);

  await prisma.user.upsert({
    where: { email: "admin@booker.dev" },
    update: {},
    create: {
      email: "admin@booker.dev",
      name: "Booker Admin",
      passwordHash: adminPasswordHash,
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "demo@booker.dev" },
    update: {},
    create: {
      email: "demo@booker.dev",
      name: "Demo User",
      passwordHash: demoPasswordHash,
      role: "USER",
    },
  });

  for (const book of books) {
    const existing = await prisma.book.findFirst({ where: { title: book.title } });
    if (!existing) {
      await prisma.book.create({ data: book });
    }
  }

  console.log("Seed complete.");
  console.log("  Admin login: admin@booker.dev / Admin123!");
  console.log("  Demo login:  demo@booker.dev / Demo123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
