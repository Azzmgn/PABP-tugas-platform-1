"use client"; // <--- INI KUNCINYA! Penanda Client-Side Rendering

import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const router = useRouter();
  const { cartCount } = useCart();
  const [searchQuery, setSearchQuery] = useState(""); // State untuk input pencarian

  // Fungsi saat tombol Enter ditekan di kolom search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Arahkan ke halaman pencarian (Nanti kita buat halamannya)
      router.push(`/search?q=${searchQuery}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold text-gray-900 flex items-center gap-2"
          >
            <span className="bg-black text-white px-2 py-1 rounded">TK</span>
            Toko Kosmetik
          </Link>

          {/* Search Bar Aktif */}
          <form
            onSubmit={handleSearch}
            className="hidden flex-1 md:flex md:mx-8"
          >
            <div className="flex w-full items-center rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 focus-within:ring-2 focus-within:ring-black focus-within:border-transparent transition-all">
              <Search className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari produk Kosmetik"
                className="ml-3 w-full bg-transparent text-sm text-gray-700 placeholder-gray-500 outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} // Update State saat mengetik
              />
            </div>
          </form>

          {/* Cart Icon dengan State */}
          <Link
            href="/cart"
            className="relative p-2 text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ShoppingCart className="h-6 w-6" />
            <span className="absolute right-0 top-0 h-5 w-5 rounded-full bg-red-600 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
