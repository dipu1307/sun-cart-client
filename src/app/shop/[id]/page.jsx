import Image from "next/image";
import AddToCartButton from "./AddToCartButton";

const ProductDetailsPage = async ({ params }) => {
  const { id } = await params;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found!</h2>
      </div>
    );
  }

  const product = await res.json();

  return (
    <section className="bg-[#f7f9f8] py-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        {/* Product Image */}
        <div className="relative h-[400px] overflow-hidden rounded-2xl bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-green-700">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
            {product.name}
          </h1>

          <p className="mt-3 text-gray-500">Brand: {product.brand}</p>

          <p className="mt-4 text-2xl font-bold text-green-700">
            ৳{product.price}
          </p>

          <p className="mt-3 text-yellow-600">⭐ {product.rating} / 5</p>

          <p className="mt-6 leading-7 text-gray-600">{product.description}</p>

          <p className="mt-5 font-medium">
            Stock:{" "}
            <span
              className={product.stock > 0 ? "text-green-600" : "text-red-600"}
            >
              {product.stock > 0
                ? `${product.stock} available`
                : "Out of stock"}
            </span>
          </p>

          <AddToCartButton product={product}/>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
