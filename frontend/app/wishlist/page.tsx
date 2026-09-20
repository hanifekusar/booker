"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Heart } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import BookCard from "@/components/BookCard";

export default function WishlistPage() {
  const { user, loading } = useAuth();
  const { items } = useWishlist();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [loading, user, router]);

  if (loading || !user) {
    return <p className="text-gray-400 p-8">Loading...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-8 w-full">
      <h1 className="text-3xl font-bold mb-2">Your Wishlist</h1>
      <p className="text-gray-500 mb-8">
        {user.notifyOnSale
          ? "You'll get an email whenever one of these goes on sale."
          : "Sale notifications are off — turn them on in your "}
        {!user.notifyOnSale && (
          <Link href="/account" className="text-blue-600 hover:underline">
            account settings
          </Link>
        )}
        {!user.notifyOnSale && "."}
      </p>

      {items.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <Heart size={40} className="mx-auto mb-4" />
          <p>Your wishlist is empty. Tap the heart on any book to save it here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {items.map((item) => (
            <BookCard key={item.id} book={item.book} />
          ))}
        </div>
      )}
    </div>
  );
}
