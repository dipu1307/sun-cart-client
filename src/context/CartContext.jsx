'use client';

import { createContext, useEffect, useState } from "react";

export const cartContext = createContext();

const CartContext = ({children}) => {
    const [cart, setCart] = useState([]);
    const [isCartLoaded, setIsCartLoaded] = useState(false);

    // Load cart from localStorage
    useEffect(() => {
      const savedCart = localStorage.getItem("suncart-cart");

      if (savedCart) {
        try {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCart(JSON.parse(savedCart));
        } catch (error) {
          console.error("Failed to load cart:", error);
          localStorage.removeItem("suncart-cart");
        }
      }
      
      setIsCartLoaded(true);
    }, []);

    // Save cart to localStorage
    useEffect(() => {
      if (isCartLoaded) {
        localStorage.setItem("suncart-cart", JSON.stringify(cart));
      }
    }, [cart, isCartLoaded]);
    const addToCart = (product) => {
      setCart((prevCart) => {
        const existingProduct = prevCart.find(
          (item) => item._id === product._id,
        );

        if (existingProduct) {
          return prevCart.map((item) =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        } else {
          return [...prevCart, { ...product, quantity: 1 }];
        }
      });
    };
    const increaseQuantity = (productId) => {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item._id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    };

    const decreaseQuantity = (productId) => {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item._id === productId && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        ),
      );
    };
    const removeFromCart = (productId) => {
      setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
    };
    const cartInfo = {
        cart,
        setCart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
    }
    return (
        <cartContext.Provider value={cartInfo}>{children}</cartContext.Provider>
    );
};

export default CartContext;