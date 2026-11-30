import Image from "next/image";
import Link from "next/link";


const FeaturedProducts = async() => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`,
        {
        cache: "no-store",
    });
    if(!res.ok){
        throw new Error("Failed to fetch prodcuts");
    }
    const products = await res.json();
    console.log(products)
    const featuredProducts = products.filter(
        (product)=>product.isFeatured === true
    )
    return (
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h2>
          <p className="mt-3 text-gray-500">
            Discover our best summer collections
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div
              key={product._id}
              className="overflow-hidden rounded-xl bg-white shadow-md"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={400}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <p className="text-sm text-gray-500">{product.brand}</p>

                <h3 className="mt-1 text-lg font-semibold text-gray-900">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  <p className="font-bold text-green-700">৳{product.price}</p>

                  <p className="text-sm text-yellow-600">★ {product.rating}</p>
                </div>
                <Link
                  href={`/shop/${product._id}`}
                  className="mt-4 block rounded-lg bg-[#244D3F] px-4 py-2 text-center font-medium text-white transition hover:bg-[#19392e]"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
};

export default FeaturedProducts;