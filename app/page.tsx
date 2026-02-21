import Link from "next/link";
import Navbar from "@/components/Navbar"; // (Memanggil file Navbar.tsx)

// Definisikan bentuk data dari API
interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  description: string;
}

// Fungsi untuk mengambil data (Dijalankan di Server/SSG)
async function getProducts() {
  const res = await fetch("https://dummyjson.com/products?limit=8");
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

export default async function Home() {
  // Panggil data produk
  const data = await getProducts();
  const products: Product[] = data.products;

  return (
    <div className="min-h-screen bg-background">
      {/* 2. BAGIAN INI DIUBAH */}
      {/* Navbar lama yang panjang dihapus, diganti dengan satu baris ini: */}
      <Navbar />

      {/* Hero Section with Image */}
      <section className="relative bg-[var(--primary)] text-[var(--foreground)] overflow-hidden">
        <div
          id="products"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text Content */}
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                Mulai Perjalanan Cantikmu
              </h1>
              <p className="text-lg text-[var(--foreground)] mb-8">
                Temukan Kosmetik terbaik untuk penampilan yang selalu memukau
                dan selalu up-to-date dengan tren terbaru.
              </p>
              <Link
                href="/products"
                className="inline-block w-fit px-8 py-3 bg-[var(--background)] text-[var(--foreground)] font-semibold rounded-lg hover:opacity-90 transition-colors"
              >
                Belanja Sekarang
              </Link>
            </div>

            {/* Featured Product Image */}
            <div className="relative h-80 sm:h-96 lg:h-full lg:min-h-96 flex items-center justify-center">
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-card shadow-2xl">
                {products.length > 0 && (
                  <img
                    src={products[0].thumbnail}
                    alt="Featured Product"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                )}
              </div>
              {/* Decorative Background Element */}
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-[var(--accent)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h2 className="mb-12 text-3xl sm:text-4xl font-bold text-[var(--foreground)]">
          Produk Terbaru
        </h2>

        {/* Product Grid Dynamic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Gambar Produk - Ukuran Diperbesar */}
              <div className="w-full h-64 bg-transparent flex items-center justify-center relative overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Info Produk */}
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-base font-semibold text-[var(--foreground)] mb-2 line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {product.description}
                </p>
                <p className="text-2xl font-bold text-[var(--foreground)] mb-4">
                  ${product.price}
                </p>

                {/* TOMBOL LINK KE HALAMAN DETAIL */}
                <Link
                  href={`/products/${product.id}`}
                  className="mt-auto block w-full text-center px-4 py-2 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg hover:opacity-90 transition-colors font-medium"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer (TETAP SAMA) */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            © 2026 TokoKosmetik. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
