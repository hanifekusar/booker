"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/lib/api";

export default function AccountPage() {
  const { user, loading, updateSettings } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [notifyOnSale, setNotifyOnSale] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) router.push("/login");
    if (user) {
      setName(user.name);
      setNotifyOnSale(user.notifyOnSale);
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <p className="text-gray-400 p-8">Loading...</p>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSaving(true);
    try {
      await updateSettings({ name, notifyOnSale });
      setMessage("Settings saved.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full max-w-lg p-8 bg-white rounded-xl shadow-lg border border-gray-100 m-20">
      <h2 className="text-3xl font-bold text-gray-900 mb-1">Account Settings</h2>
      <p className="text-gray-500 mb-8">{user.email}</p>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {error && <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</p>}
        {message && <p className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-lg px-3 py-2">{message}</p>}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          />
        </div>

        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer">
          <div>
            <p className="font-medium text-gray-900">Notify me about wishlist sales</p>
            <p className="text-sm text-gray-500">Get an email when a wishlisted book goes on sale.</p>
          </div>
          <input
            type="checkbox"
            checked={notifyOnSale}
            onChange={(e) => setNotifyOnSale(e.target.checked)}
            className="h-5 w-5 accent-blue-600"
          />
        </label>

        <button
          disabled={saving}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition shadow-md"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  );
}
