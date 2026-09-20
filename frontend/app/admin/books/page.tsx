"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { api, ApiError } from "@/lib/api";
import { Book } from "@/types";

export default function AdminBooksPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [books, setBooks] = useState<Book[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== "ADMIN")) router.push("/");
  }, [loading, user, router]);

  const loadBooks = () => {
    api
      .get<{ books: Book[] }>("/api/books?pageSize=50")
      .then((res) => setBooks(res.books))
      .catch(() => setError("Could not load books."));
  };

  useEffect(() => {
    if (user?.role === "ADMIN") loadBooks();
  }, [user]);

  if (loading || !user || user.role !== "ADMIN") {
    return <p className="text-gray-400 p-8">Loading...</p>;
  }

  const updateBook = async (book: Book, data: Partial<Pick<Book, "price" | "salePrice" | "onSale">>) => {
    setBusyId(book.id);
    setError(null);
    setMessage(null);
    try {
      const res = await api.patch<{ book: Book; notified?: number }>(`/api/books/${book.id}`, data);
      setBooks((prev) => prev.map((b) => (b.id === book.id ? res.book : b)));
      if (res.notified !== undefined) {
        setMessage(
          res.notified > 0
            ? `"${res.book.title}" marked on sale — emailed ${res.notified} wishlister${res.notified === 1 ? "" : "s"}.`
            : `"${res.book.title}" marked on sale — no one has it wishlisted yet.`
        );
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8 w-full">
      <h1 className="text-3xl font-bold mb-2">Manage Books</h1>
      <p className="text-gray-500 mb-8">
        Marking a book on sale emails every user who wishlisted it and has sale notifications enabled.
      </p>

      {error && <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-4">{error}</p>}
      {message && <p className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-lg px-3 py-2 mb-4">{message}</p>}

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-left">
            <tr>
              <th className="p-4">Book</th>
              <th className="p-4">Price</th>
              <th className="p-4">Sale Price</th>
              <th className="p-4">On Sale</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <BookRow key={book.id} book={book} busy={busyId === book.id} onUpdate={updateBook} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BookRow({
  book,
  busy,
  onUpdate,
}: {
  book: Book;
  busy: boolean;
  onUpdate: (book: Book, data: Partial<Pick<Book, "price" | "salePrice" | "onSale">>) => void;
}) {
  const [price, setPrice] = useState(String(book.price));
  const [salePrice, setSalePrice] = useState(book.salePrice != null ? String(book.salePrice) : "");

  return (
    <tr className="border-t">
      <td className="p-4">
        <p className="font-medium text-gray-900">{book.title}</p>
        <p className="text-gray-400">{book.author}</p>
      </td>
      <td className="p-4">
        <div className="flex items-center gap-2">
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-24 px-2 py-1 border border-gray-200 rounded"
          />
          <button
            disabled={busy}
            onClick={() => onUpdate(book, { price: Number(price) })}
            className="text-blue-600 text-xs font-medium hover:underline disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </td>
      <td className="p-4">
        <div className="flex items-center gap-2">
          <input
            value={salePrice}
            onChange={(e) => setSalePrice(e.target.value)}
            placeholder="—"
            className="w-24 px-2 py-1 border border-gray-200 rounded"
          />
          <button
            disabled={busy}
            onClick={() => onUpdate(book, { salePrice: salePrice ? Number(salePrice) : null })}
            className="text-blue-600 text-xs font-medium hover:underline disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </td>
      <td className="p-4">
        <button
          disabled={busy}
          onClick={() => onUpdate(book, { onSale: !book.onSale })}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition disabled:opacity-50 ${
            book.onSale ? "bg-red-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {book.onSale ? "On Sale" : "Mark on sale"}
        </button>
      </td>
    </tr>
  );
}
