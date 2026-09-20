"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Book } from "@/types";
import { useCart } from "@/context/cartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";

export default function BookCard({ book }: { book: Book }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const wishlisted = isWishlisted(book.id);
  const displayPrice = book.onSale && book.salePrice != null ? book.salePrice : book.price;

  return (
    <div className="group flex flex-col bg-white rounded-2xl p-4 border border-transparent hover:border-blue-100 hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-[3/4] mb-4 overflow-hidden rounded-xl">
        <Link href={`/books/${book.id}`}>
          <img
            src={book.image}
            alt={book.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        {book.onSale && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            SALE
          </span>
        )}
        {user && (
          <button
            onClick={() => toggleWishlist(book.id)}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute top-2 right-2 p-2 bg-white/90 rounded-full shadow hover:bg-white transition"
          >
            <Heart
              size={18}
              className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-500"}
            />
          </button>
        )}
      </div>

      <div className="flex flex-col flex-grow">
        <span className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-1">{book.category}</span>
        <Link href={`/books/${book.id}`}>
          <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1 hover:text-blue-600 transition">
            {book.title}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mb-4">{book.author}</p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">${displayPrice.toFixed(2)}</span>
            {book.onSale && book.salePrice != null && (
              <span className="text-sm text-gray-400 line-through">${book.price.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(book)}
            className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-colors shadow-sm active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
