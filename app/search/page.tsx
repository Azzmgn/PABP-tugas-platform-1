import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowLeft } from "lucide-react";

// 1. Definisikan Tipe Data Produk
interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

// 2. Komponen Halaman Pencarian (SSR)
// Mengambil 'searchParams' dari URL (contoh: ?q=laptop)
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;
  const query = q || ""; // Kata kunci pencarian

  // 3. Fetch Data ke API Search (SSR)
  // Kita gunakan try-catch agar tidak error jika API bermasalah
  let products: Product[] = [];

  try {
    const res = await fetch(
      `https://dummyjson.com/products/search?q=${query}`,
      {
        cache: "no-store", // Wajib SSR agar hasil pencarian selalu baru
      },
    );
    const data = res.json();
    products = (await data).products;
  } catch (error) {
    console.error("Gagal mencari produk:", error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar tetap kita pasang agar user bisa cari lagi */}
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="flex items-center text-gray-600 mb-6 hover:text-black"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Home
        </Link>

        <h1 className="text-2xl font-bold mb-6">
          Hasil Pencarian untuk: "<span className="text-blue-600">{query}</span>
          "
        </h1>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              Tidak ada produk yang ditemukan.
            </p>
            <p className="text-sm text-gray-400">
              Coba kata kunci lain seperti.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-video w-full bg-gray-200 relative">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold truncate text-gray-900">
                    {product.title}
                  </h3>
                  <p className="text-lg font-bold text-gray-900 my-2">
                    ${product.price}
                  </p>
                  <Link
                    href={`/products/${product.id}`}
                    className="block w-full text-center bg-black text-white py-2 rounded text-sm hover:bg-gray-800 transition-colors"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
