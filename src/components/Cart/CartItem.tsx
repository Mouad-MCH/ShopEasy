import { Product } from "@/src/types"
import Icon from "../ui/Icon";
import { ArrowLeft, ArrowRight, Trash } from "lucide-react";
import Image from "next/image";
import { useCartContext } from "@/src/context/Cart-provider";


interface CartItemProps extends Product {
    quantity: number;
}

const CartItem = ({ product } : {product: CartItemProps}) => {
    const {increment, desincrement, removeFromCart} = useCartContext()
  return (
    <div className="cartItem">
        <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 bg-ink-placeholder rounded-lg">
                <Image
                  src={product.image}
                  fill
                  alt={product.title}
                  className="object-contain object-center p-3"
                />
            </div>
            <div className="item__info">
                <h2>{product.title}</h2>
                <p className="text-ink-muted font-bold ">{product.category}</p>
                <span className="font-extrabold text-xl text-primary">{product.price}$</span>

                <div className="count mt-4">
                    <div className={`btn ${product.quantity === 1 ? 'opacity-50': ''}`} onClick={product.quantity !== 1 ? () => desincrement(product.id): () => {}}>
                        <Icon icon={ArrowLeft} size={10} />
                    </div>
                    <span>{product.quantity}</span>
                    <div className="btn" onClick={() => increment(product.id)}>
                        <Icon icon={ArrowRight} size={10} />
                    </div>
                </div>
            </div>
        </div>

        <div onClick={() => removeFromCart(product.id)}>
            <Icon icon={Trash} className="hover:text-primary cursor-pointer"/>
        </div>
        
    </div>
  )
}

export default CartItem
