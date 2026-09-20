"use client";
import { ShoppingCart, BookOpen, Heart, User as UserIcon, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from "@/context/cartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <nav className="flex justify-between items-center p-6 shadow-sm bg-white sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
        <BookOpen size={28} />
        <span>Booker</span>
      </Link>

      <div className="flex items-center gap-3">
        {user?.role === "ADMIN" && (
          <Link href="/admin/books" className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-blue-600 transition px-2">
            <ShieldCheck size={18} />
            Admin
          </Link>
        )}

        {user && (
          <Link href="/wishlist">
            <div className="p-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition" aria-label="Wishlist">
              <Heart size={20} className="text-gray-700" />
            </div>
          </Link>
        )}

        <Link href={'/cart'}>
          <div className="relative p-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition" aria-label="Cart">
            <ShoppingCart size={20} className="text-gray-700" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                {cart.length}
              </span>
            )}
          </div>
        </Link>

        {user ? (
          <div className="flex items-center gap-2 pl-2">
            <Link href="/account" className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition">
              <UserIcon size={18} />
              {user.name.split(" ")[0]}
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm font-medium text-gray-400 hover:text-red-600 transition"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
          >
            Sign in
          </Link>
        )}
      </div>
    </nav>
  );
}
