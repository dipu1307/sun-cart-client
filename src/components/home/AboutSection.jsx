import Image from "next/image";
import Link from "next/link";



const AboutSection = () => {
    return (
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* About Image */}
          <div className="relative h-[350px] overflow-hidden rounded-2xl md:h-[450px]">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              alt="SunCart summer fashion collection"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* About Content */}
          <div>
            <p className="mb-3 font-semibold uppercase tracking-wider text-green-700">
              About SunCart
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
              Making Your Summer Shopping Experience Better
            </h2>

            <p className="mt-6 leading-7 text-gray-600">
              Welcome to SunCart! We bring you a carefully selected collection
              of summer essentials, fashion, accessories, footwear and skincare
              products.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              Our goal is to make online shopping simple, convenient and
              enjoyable. Discover your summer style with SunCart.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-block rounded-lg bg-green-700 px-7 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>
    );
};

export default AboutSection;