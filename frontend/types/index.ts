export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string | null;
  price: number;
  onSale: boolean;
  salePrice?: number | null;
  image: string;
  category: string;
  stock: number;
}

export interface CartItem extends Book {
  quantity: number;
}

export type Role = "USER" | "ADMIN";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  notifyOnSale: boolean;
}

export interface WishlistItem {
  id: string;
  bookId: string;
  createdAt: string;
  book: Book;
}
