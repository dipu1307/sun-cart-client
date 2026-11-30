import Image from "next/image";
import ProductList from "./ProductList";


const ShopPage = async () => {
  // Fetch products and categories together
  const [productsRes, categoriesRes] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
      cache: "no-store",
    }),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
      cache: "no-store",
    }),
  ]);

  if (!productsRes.ok || !categoriesRes.ok) {
    throw new Error("Failed to fetch shop data");
  }

  const products = await productsRes.json();
  const categories = await categoriesRes.json();
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
          <p className="mt-3 text-gray-500">
            Explore our complete summer collection
          </p>
        </div>

        {/* Product Count */}
        {/* <p className="mb-6 text-sm text-gray-600">
          Showing {products.length} products
        </p> */}

        {/* Products List */}
        <ProductList products={products} categories={categories} />
      </div>
    </main>
  );
};;

export default ShopPage;