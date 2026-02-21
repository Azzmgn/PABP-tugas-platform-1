import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowLeft } from "lucide-react";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  description: string;
  category: string;
}

async function getCosmeticProducts() {
  const res = await fetch("https://dummyjson.com/products?limit=100", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  // Filter categories that match cosmetics/fragrances/skincare
  const cosmetics = data.products.filter((p: Product) =>
    ["fragrances", "skincare", "cosmetics", "beauty"].includes(p.category),
  );
  return cosmetics;
}

export default async function ProductsPage() {
  const products: Product[] = await getCosmeticProducts();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/"
          className="mb-6 inline-flex items-center text-sm font-medium text-gray-600 hover:text-black"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Beranda
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-6">
          Produk Kosmetik
        </h1>

        {products.length === 0 ? (
          <p className="text-gray-600">Belum ada produk kosmetik.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="w-full h-64 bg-transparent flex items-center justify-center relative overflow-hidden">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-semibold text-foreground mb-2 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <p className="text-xl font-bold text-foreground mb-4">
                    ${product.price}
                  </p>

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
        )}
      </main>
    </div>
  );
}
