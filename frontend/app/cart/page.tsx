"use client";
import { useCart } from '@/context/cartContext';
import { Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, totalPrice } = useCart();

  return (
    <div className="max-w-4xl mx-auto p-8">
      <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition">
        <ArrowLeft size={20} />
        Back to Shopping
      </Link>

      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* List of Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.length === 0 ? (
            <p className="text-gray-500 text-lg">Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border">
                <img src={item.image} alt={item.title} className="w-20 h-24 object-cover rounded-md" />
                <div className="flex-grow">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  <p className="font-semibold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Order Summary Card */}
        <div className="bg-white p-6 rounded-2xl shadow-md border h-fit sticky top-24">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 text-gray-600 border-b pb-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
          </div>
          <div className="flex justify-between font-bold text-lg py-4">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}