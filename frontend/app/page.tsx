"use client";

import { Book } from '@/types';
import {useCart} from '@/context/cartContext'

// Example Mock Data with Type
const books: Book[] = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", price: 34.99, image: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=400", category: "Tech" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt", price: 39.95, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400", category: "Tech" },
  { id: 3, title: "Dune", author: "Frank Herbert", price: 25.00, image: "https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?auto=format&fit=crop&q=80&w=400", category: "Sci-Fi" },
];

export default function StoreFront() {


  const {addToCart, cart} = useCart();

  return (
    <div className="min-h-screen">
      <main className="max-w-7xl mx-auto p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Best Sellers</h1>
            <p className="text-lg text-gray-500 mt-2">Discover the most popular books this week.</p>
          </div>
          <div className="flex gap-2">
            {/* Simple Category Filter Pill */}
            {["All", "Tech", "Sci-Fi"].map((cat) => (
              <button key={cat} className="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm font-medium hover:border-blue-500 transition">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {books.map((book) => (
            <div key={book.id} className="group flex flex-col bg-white rounded-2xl p-4 border border-transparent hover:border-blue-100 hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-[3/4] mb-4 overflow-hidden rounded-xl">
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              
              <div className="flex flex-col flex-grow">
                <span className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-1">{book.category}</span>
                <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{book.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{book.author}</p>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className="text-xl font-bold text-gray-900">${book.price.toFixed(2)}</span>
                  <button 
                    onClick={() => addToCart(book)}
                    className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-colors shadow-sm active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}