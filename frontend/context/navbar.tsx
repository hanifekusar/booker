"use client";
import { ShoppingCart, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { useCart } from "@/context/cartContext";

interface NavbarProps {
  cartCount: number;
}


export default function Navbar() {
  const {cart} = useCart();

  return (
    <nav className="flex justify-between items-center p-6 shadow-sm bg-white sticky top-0 z-50">
      <div className="flex items-center gap-2 font-bold text-xl text-blue-600">
        <BookOpen size={28} />
        <span>Booker</span>
      </div>
      <Link href={'/cart'}>
        <div className="relative p-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition">
          <ShoppingCart size={20} className="text-gray-700" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
              {cart.length}
            </span>
          )}
          
        </div>
      </Link>
      
    </nav>
  );
}