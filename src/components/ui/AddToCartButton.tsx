"use client";

import { Product } from "@/src/types";
import { useCartContext } from "@/src/context/Cart-provider";

const AddToCartButton = ({ product }: { product: Product }) => {
  const { addToCart } = useCartContext();

  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-ink rounded-lg text-surface w-full h-10 mt-10 hover:bg-ink/80"
    >
      Add To Cart
    </button>
  );
};

export default AddToCartButton;
