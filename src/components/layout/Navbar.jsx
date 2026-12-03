'use client'

import Link from "next/link";
import { Menu, X, Search, Heart, ShoppingBag, UserRound } from "lucide-react";
import { useContext, useState } from "react";
import { cartContext } from "@/context/CartContext";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const Navbar = () => {
    const[isMenuOpen, setIsMenuOpen] = useState(false);
    const {cart} = useContext(cartContext);
    const {data: session, isPending}  = authClient.useSession();
    const router = useRouter();
    const totalItems = cart.reduce((total,item) => total + item.quantity,
    0)
    const handleLogout=async()=>{
      const {error} = await authClient.signOut();
      if(error){
        toast.error(error.message);
      }
      toast.success("Logged out successfully");
      router.push('/');
      router.refresh();
    }
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-green-800 transition-colors hover:text-green-600"
        >
          SunCart
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            className="relative py-2 text-sm font-medium text-gray-700 transition-colors duration-300 hover:text-green-700 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-700 after:transition-all after:duration-300 hover:after:w-full"
            href="/"
          >
            Home
          </Link>
          <Link
            className="relative py-2 text-sm font-medium text-gray-700 transition-colors duration-300 hover:text-green-700 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-700 after:transition-all after:duration-300 hover:after:w-full"
            href="/shop"
          >
            Shop
          </Link>
          <Link
            className="relative py-2 text-sm font-medium text-gray-700 transition-colors duration-300 hover:text-green-700 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-700 after:transition-all after:duration-300 hover:after:w-full"
            href="/categories"
          >
            Categories
          </Link>
          <Link
            className="relative py-2 text-sm font-medium text-gray-700 transition-colors duration-300 hover:text-green-700 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-700 after:transition-all after:duration-300 hover:after:w-full"
            href="/about"
          >
            About
          </Link>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-gray-700 ">
          <button
            className="transition-all duration-300 hover:-translate-y-0.5 hover:text-green-700"
            aria-label="Search"
          >
            <Search size={21} />
          </button>

          <button
            className="transition-all duration-300 hover:-translate-y-0.5 hover:text-green-700"
            aria-label="Wishlist"
          >
            <Heart size={21} />
          </button>

          <Link
            href="/cart"
            className="relative transition-all duration-300 hover:-translate-y-0.5 hover:text-green-700"
            aria-label={`Shopping bag, ${totalItems} items`}
          >
            <ShoppingBag size={21} />

            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-700 text-xs font-semibold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {!isPending &&
            (session ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700">
                  Hi, {session.user.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-700 hover:text-green-700"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                >
                  Sign Up
                </Link>
              </div>
            ))}

          {/* Mobile Menu Button */}
          <button
            className="rounded-md p-1 transition-colors hover:bg-green-50 hover:text-green-700 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="flex flex-col gap-3 border-t border-gray-100 bg-white px-6 py-5 shadow-sm md:hidden">
          <Link
            className="rounded-md px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700"
            href="/"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            className="rounded-md px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700"
            href="/shop"
            onClick={() => setIsMenuOpen(false)}
          >
            Shop
          </Link>
          <Link
            className="rounded-md px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700"
            href="/categories"
            onClick={() => setIsMenuOpen(false)}
          >
            Categories
          </Link>
          <Link
            className="rounded-md px-3 py-2 text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700"
            href="/about"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          {!isPending &&
            (session ? (
              <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
                <p className="px-3 text-sm font-medium text-gray-700">
                  Hi, {session.user.name}
                </p>

                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="rounded-md bg-red-50 px-3 py-2 text-left font-medium text-red-600 hover:bg-red-100"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-gray-700 hover:bg-green-50"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-md bg-green-600 px-3 py-2 text-center font-medium text-white hover:bg-green-700"
                >
                  Sign Up
                </Link>
              </div>
            ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
