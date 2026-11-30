import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-white">SunCart</h2>
          <p className="text-sm leading-7 text-gray-400">
            Discover your perfect summer style with SunCart. Shop quality
            products at affordable prices.
          </p>

          <div className="mt-5 flex gap-4">
            <a href="#" aria-label="Facebook">
              <FaFacebookF
                size={20}
                className="cursor-pointer hover:text-white"
              />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram
                size={20}
                className="cursor-pointer hover:text-white"
              />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter
                size={20}
                className="cursor-pointer hover:text-white"
              />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/shop">Shop</Link>
            </li>
            <li>
              <Link href="/categories">Categories</Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Customer Support
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/shipping">Shipping Policy</Link>
            </li>
            <li>
              <Link href="/returns">Return Policy</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Contact Information
          </h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={18} />
              support@suncart.com
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} />
              +880 1234-567890
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} />
              Dhaka, Bangladesh
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 px-6 py-5 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} SunCart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
