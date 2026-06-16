import { Product } from "@/src/types"
import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { ShoppingCart } from "lucide-react";


interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product } : ProductCardProps) => {
  return (
    <div className="card">
      <div className="card__top">
        <span className="absolute text-surface bg-ink rounded-full px-3 py-1 text-sm top-1 left-1">{product.category}</span>
        <Image
          src={product.image}
          fill
          alt={product.title}
          className="object-contain object-center p-4"
        />
      </div>

      <div className="info mb-5">
        <h1 className="text-lg mt-4 mb-2">{product.title.length > 20 ? `${product.title.slice(0,20)}...` : product.title}</h1>
        <p className="text-2xl font-extrabold text-primary">{product.price} $</p>
      </div>

      <div className="action">
        <Link href={`/products/${product.id}`} className="bg-surface-alt hover:bg-surface-alt/60 flex-1 flex-center h-10 font-bloder rounded-md">Show Details</Link>
        <button className="outline-0 rounded-md w-10 h-10 flex-center bg-ink hover:bg-ink/80">
            <Icon icon={ShoppingCart} className="text-surface"/>
        </button>
      </div>
    </div>
  )
}

export default ProductCard
