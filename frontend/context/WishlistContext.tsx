"use client";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { WishlistItem } from "@/types";
import { useAuth } from "@/context/AuthContext";

interface WishlistContextType {
  items: WishlistItem[];
  isWishlisted: (bookId: string) => boolean;
  toggleWishlist: (bookId: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>([]);

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    const res = await api.get<{ items: WishlistItem[] }>("/api/wishlist");
    setItems(res.items);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isWishlisted = (bookId: string) => items.some((item) => item.bookId === bookId);

  const toggleWishlist = async (bookId: string) => {
    if (!user) return;
    if (isWishlisted(bookId)) {
      setItems((prev) => prev.filter((item) => item.bookId !== bookId));
      await api.delete(`/api/wishlist/${bookId}`);
    } else {
      const res = await api.post<{ item: WishlistItem }>(`/api/wishlist/${bookId}`);
      setItems((prev) => [res.item, ...prev]);
    }
  };

  return (
    <WishlistContext.Provider value={{ items, isWishlisted, toggleWishlist, refresh }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
};
