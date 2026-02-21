"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingCart, Star, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

// 1. Definisikan Tipe Data untuk Detail Produk
interface ProductDetail {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

// 2. Component Utama
export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    // Fetch data produk
    async function fetchProduct() {
      try {
        const { id } = await params;
        const res = await fetch(`https://dummyjson.com/products/${id}`, {
          cache: "no-store",
        });

        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (error) {
        console.error("Gagal fetch produk:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [params]);

  const handleAddToCart = () => {
    if (product && quantity > 0) {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: quantity,
      });
      alert(`${quantity} item ditambahkan ke keranjang!`);
      setQuantity(1);
    }
  };

  const handleBuyNow = () => {
    if (product && quantity > 0) {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: quantity,
      });
      router.push("/cart");
    }
  };

  // Tampilan loading
  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <p className="text-lg font-semibold">Memuat produk...</p>
      </div>
    );
  }

  // Tampilan jika produk tidak ditemukan
  if (!product) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Produk tidak ditemukan</h1>
        <Link href="/" className="text-blue-500 hover:underline">
          Kembali ke Home
        </Link>
      </div>
    );
  }

  // Hitung harga asli sebelum diskon (untuk tampilan coret)
  const originalPrice = (
    product.price /
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Tombol Kembali */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-[var(--foreground)]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Beranda
        </Link>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
          {/* BAGIAN KIRI: GAMBAR */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-full w-full object-contain p-4"
            />
          </div>

          {/* BAGIAN KANAN: DETAIL INFO */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="inline-block rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-foreground)] uppercase">
                {product.category}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex items-center space-x-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.round(product.rating) ? "fill-current" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.rating} / 5.0)
              </span>
            </div>

            {/* Harga */}
            <div className="mt-6 flex items-baseline space-x-4">
              <span className="text-4xl font-bold text-[var(--foreground)]">
                ${product.price}
              </span>
              <span className="text-lg text-muted-foreground line-through">
                ${originalPrice}
              </span>
              <span className="text-sm font-medium text-[var(--accent-foreground)]">
                Hemat {product.discountPercentage}%
              </span>
            </div>

            <p className="mt-6 text-[var(--foreground)] leading-relaxed">
              {product.description}
            </p>

            {/* Status Stock */}
            <div className="mt-6 flex items-center space-x-2 text-sm text-[var(--accent-foreground)]">
              <Check className="h-4 w-4" />
              <span>Stok Tersedia ({product.stock} unit)</span>
            </div>

            {/* Quantity Selector */}
            <div className="mt-6 flex items-center space-x-4">
              <label className="text-sm font-medium text-muted-foreground">
                Jumlah:
              </label>
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-muted-foreground hover:bg-[var(--secondary)] rounded transition-colors"
                >
                  −
                </button>
                <span className="px-4 py-2 font-medium text-[var(--foreground)]">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="px-3 py-2 text-muted-foreground hover:bg-[var(--secondary)] rounded transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-8 flex gap-4">
              <button
                onClick={handleBuyNow}
                className="flex-1 rounded-lg bg-[var(--primary)] py-4 text-base font-bold text-[var(--primary-foreground)] shadow transition-transform hover:opacity-90 active:scale-[0.98]"
              >
                Beli Sekarang
              </button>
              <button
                onClick={handleAddToCart}
                className="flex items-center justify-center rounded-lg border-2 border-border px-6 py-4 text-[var(--foreground)] hover:bg-[var(--secondary)] hover:border-[var(--accent)] transition-colors"
                title="Tambah ke Keranjang"
              >
                <ShoppingCart className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
