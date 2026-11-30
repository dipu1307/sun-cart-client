"use client";

import { useContext } from "react";
import { cartContext } from "@/context/CartContext";
import { ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";

const CartPage = () => {
  const { cart, increaseQuantity, decreaseQuantity,removeFromCart } = useContext(cartContext);
  console.log("Cart context", useContext);
  console.log('remove funciton', removeFromCart);
  const totalPrice = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
          <div className="mb-5 rounded-full bg-green-50 p-6">
            <ShoppingCart size={48} className="text-green-800" />
          </div>

          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            Your Cart is Empty!
          </h2>

          <p className="mb-6 text-gray-500">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            href="/shop"
            className="rounded-lg bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div>
          <p className="mb-4 text-gray-600">
            You have {cart.length} different products in your cart.
          </p>

          {cart.map((product) => (
            <div
              key={product._id}
              className="mb-4 flex flex-col gap-4 rounded-xl border border-gray-200 p-5 sm:flex-row sm:items-center"
            >
              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="h-24 w-24 rounded-lg object-cover"
              />

              {/* Product Information */}
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900">
                  {product.name}
                </h2>

                <p className="text-sm text-gray-500">{product.brand}</p>

                <p className="mt-2 font-semibold text-green-800">
                  ৳{product.price}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQuantity(product._id)}
                  className="rounded-md border px-3 py-1 hover:bg-gray-100"
                >
                  -
                </button>

                <span className="font-semibold">{product.quantity}</span>

                <button
                  onClick={() => increaseQuantity(product._id)}
                  className="rounded-md border px-3 py-1 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              {/* Subtotal */}
              <div className="flex flex-col items-end gap-3">
                {/* Subtotal */}
                <p className="font-bold text-gray-900">
                  ৳{product.price * product.quantity}
                </p>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:border-red-300 hover:bg-red-100"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Order Summary */}
      <div className="mt-8 ml-auto max-w-md rounded-xl border border-gray-200 p-6">
        <h2 className="mb-4 text-xl font-bold text-gray-900">Order Summary</h2>

        <div className="flex justify-between border-t pt-4">
          <span className="font-semibold text-gray-700">Total Price</span>

          <span className="text-xl font-bold text-green-800">
            ৳{totalPrice}
          </span>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
