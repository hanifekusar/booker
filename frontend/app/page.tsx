"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Book } from "@/types";
import BookCard from "@/components/BookCard";
import { Search } from "lucide-react";

export default function StoreFront() {
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .get<{ categories: string[] }>("/api/books/categories")
      .then((res) => setCategories(res.categories))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category !== "All") params.set("category", category);

    const timeout = setTimeout(() => {
      api
        .get<{ books: Book[] }>(`/api/books?${params.toString()}`)
        .then((res) => setBooks(res.books))
        .catch(() => setError("Could not load books. Is the backend running?"))
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timeout);
  }, [search, category]);

  return (
    <div className="min-h-screen w-full">
      <main className="max-w-7xl mx-auto p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Best Sellers</h1>
            <p className="text-lg text-gray-500 mt-2">Discover the most popular books this week.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title or author..."
                className="pl-9 pr-4 py-2 rounded-full border border-gray-200 bg-white text-sm w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {["All", ...categories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                    category === cat
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "border-gray-200 bg-white hover:border-blue-500"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && <p className="text-red-600 mb-6">{error}</p>}
        {!error && loading && <p className="text-gray-400">Loading books...</p>}
        {!error && !loading && books.length === 0 && (
          <p className="text-gray-400">No books match your search.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </main>
    </div>
  );
}
