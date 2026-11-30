'use client';

import { cartContext } from '@/context/CartContext';
import React, { useContext } from 'react';

const AddToCartButton = ({product}) => {
    const {addToCart} = useContext(cartContext);
    const handleAddToCart =()=>{
        // console.log('button clicked');
        addToCart(product);
        // console.log('add to cart working',product);
        console.log("Product Name:", product.name);
        console.log("Product ID:", product._id);
    }
    return (
        <button onClick={handleAddToCart}
        disabled={product.stock === 0}
        className="mt-8 rounded-lg bg-[#244D3F] px-8 py-3 font-semibold text-white transition hover:bg-[#19392e] disabled:cursor-not-allowed disabled:bg-gray-400">
            Add To Cart
            
        </button>
    );
};

export default AddToCartButton;