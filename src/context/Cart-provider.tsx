"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { Product } from "@/src/types";
import { products } from "../data/products";

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  cartCount: number;
  increment: (productId: number) => void;
  desincrement: (productId: number) => void;
  articlsCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

const CartProvider = ({ children }: { children: ReactNode }) => {
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCartItems((prov) => {
      const existing = prov.find((item) => item.id === product.id);
      if(existing) {
        return prov.map((item) => 
           item.id === product.id
            ? {...item, quantity: item.quantity + 1}
            : item
        )
      }

      return [...prov , {...product , quantity: 1}];
    })
  }

  const removeFromCart = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };
  

  const increment = (productId: number) => {
    const existing = cartItems.find(i => i.id === productId);
    const priceOld = products.find(p => p.id === productId)
    if(!existing) {
      throw new Error('product not found')
    }

    setCartItems((prov) => {
      return prov.map(i => 
          i.id === productId
          ? {...i, quantity: i.quantity +1 , price: parseFloat((i.price + priceOld!.price).toFixed(2))}
          : i
      )
    })
  }

  const desincrement = (productId: number) => {
    const existing = cartItems.find(i => i.id === productId);
    const priceOld = products.find(p => p.id === productId)
    if(!existing) {
      throw new Error('product not found')
    }

    setCartItems((prov) => {
      
      return prov.map(i => 
          i.id === productId
          ? {...i, quantity: i.quantity -1 , price: parseFloat((i.price - priceOld!.price).toFixed(2)) }
          : i
      )
    })
  }


  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const articlsCount = cartItems.length;

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, cartCount, increment, desincrement, articlsCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext must be used inside CartProvider");
  }
  return context;
};

export default CartProvider;
