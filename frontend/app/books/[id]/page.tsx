"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Heart } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { Book } from "@/types";
import { useCart } from "@/context/cartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [book, setBook] = useState<Book | null>(null);
  const [notFound, setNotFound] = useState(false);

  const { addToCart } = useCart();
  const { user } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    api
      .get<{ book: Book }>(`/api/books/${id}`)
      .then((res) => setBook(res.book))
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center">
        <p className="text-gray-500 mb-4">This book could not be found.</p>
        <button onClick={() => router.push("/")} className="text-blue-600 font-medium">
          Back to store
        </button>
      </div>
    );
  }

  if (!book) {
    return <p className="text-gray-400 p-8">Loading...</p>;
  }

  const wishlisted = isWishlisted(book.id);
  const displayPrice = book.onSale && book.salePrice != null ? book.salePrice : book.price;

  return (
    <div className="max-w-5xl mx-auto p-8 w-full">
      <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition w-fit">
        <ArrowLeft size={20} />
        Back to Shopping
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
          <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col">
          <span className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-2">{book.category}</span>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">{book.title}</h1>
          <p className="text-gray-500 mb-6">by {book.author}</p>

          {book.description && <p className="text-gray-600 leading-relaxed mb-6">{book.description}</p>}

          <div className="flex items-center gap-3 mb-8">
            <span className="text-2xl font-bold text-gray-900">${displayPrice.toFixed(2)}</span>
            {book.onSale && book.salePrice != null && (
              <span className="text-lg text-gray-400 line-through">${book.price.toFixed(2)}</span>
            )}
            {book.onSale && (
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">SALE</span>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => addToCart(book)}
              className="flex-1 bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors shadow-sm active:scale-95"
            >
              Add to Cart
            </button>
            {user && (
              <button
                onClick={() => toggleWishlist(book.id)}
                className="p-3 border border-gray-200 rounded-xl hover:border-red-300 transition"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={20} className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-500"} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
