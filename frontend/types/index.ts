export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends Book {
  quantity: number;
}