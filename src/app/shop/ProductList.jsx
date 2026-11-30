'use client';
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";


const ProductList = ({products, categories}) => {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [sortOption, setSortOption] = useState("default");
    const [searchTerm, setSearchTerm] = useState("");
    const [ currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 8;
    
    

    const filteredProducts = selectedCategory === "all" ? products : products.filter((product)=> product.category === selectedCategory);
    const searchProducts = filteredProducts.filter((product)=>{
      return(
        product.name.toLowerCase().includes(searchTerm.toLocaleLowerCase()) || product.brand.toLowerCase().includes(searchTerm.toLocaleLowerCase())
      );
    })
    const sortedProducts = [...searchProducts].sort((a,b)=>{
      if(sortOption === 'low') return a.price - b.price;
      if(sortOption === 'high') return b.price - a.price;
      if(sortOption === 'rating') return b.rating - a.rating;
      return 0;
    }
    
    
  )
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;

  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);
  
    return (
      <div>
        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products by name or brand..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
          />
        </div>
        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => {
              setSelectedCategory("all");
              setCurrentPage(1);
            }}
            className="rounded-full bg-green-700 px-5 py-2 text-white"
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category._id}
              onClick={() => {
                setSelectedCategory(category.slug);
                setCurrentPage(1);
              }}
              className="rounded-full border border-gray-300 px-5 py-2 hover:bg-green-700 hover:text-white"
            >
              {category.name}
            </button>
          ))}
        </div>
        {/* Sorting Dropdown */}
        <div className="mb-6 flex justify-end">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="default">Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Rating: High to Low</option>
          </select>
        </div>
        <p className="mb-4 text-sm text-gray-500">
          Showing {sortedProducts.length} products
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sortedProducts.length > 0 ? (
            currentProducts.map((product) => (
              <div
                key={product._id}
                className="overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-lg"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>

                <div className="p-4">
                  <p className="text-sm text-gray-500">{product.brand}</p>

                  <h2 className="mt-2 font-semibold text-gray-900">
                    {product.name}
                  </h2>

                  <div className="mt-3 flex items-center justify-between">
                    <p className="font-bold text-green-700">৳{product.price}</p>

                    <p className="text-sm text-orange-500">
                      ★ {product.rating}
                    </p>
                  </div>

                  <Link
                    href={`/shop/${product._id}`}
                    className="mt-4 block rounded-lg bg-[#244D3F] px-4 py-2 text-center font-medium text-white transition hover:bg-[#19392e]"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full py-10 text-center text-gray-500">
              No products found. Try another search or category.
            </p>
          )}
        </div>
        {/* Pagination */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    );
};

export default ProductList;