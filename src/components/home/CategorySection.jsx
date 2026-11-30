import Image from "next/image";


const CategorySection = async() => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`,{
        cache: "no-store",
    });
    if(!res.ok){
        throw new Error("faild to fetch categories");
    }
    const categories = await res.json();
    console.log(categories);
    return (
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Shop By Category</h2>
          <p className="mt-3 text-gray-500">Explore our summer collections</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category._id}
              className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Image
                src={category.image}
                alt={category.imageAlt}
                height={200}
                width={200}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-900">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
};

export default CategorySection;