"use client";

import { ShoppingCart } from "lucide-react"
import Icon from "./Icon"
import { useCartContext } from "@/src/context/Cart-provider"


const CartButton = () => {
   const {cartCount} = useCartContext()
;  return (
    <div className=" flex items-center gap-2 border border-ink px-3 py-2 rounded-lg hover:bg-ink hover:text-surface transition-all duration-300">
      <Icon icon={ShoppingCart} size={15} />
      <h4>Cart</h4>
      <span className="bg-primary/50 w-5 h-5 rounded-full flex-center text-primary">{cartCount}</span>
    </div>
  )
}

export default CartButton
