'use client'
import { useState } from "react"
import { useCartContext } from "@/src/context/Cart-provider"
import CartItem from "./CartItem"
import { Lock, ShoppingBag } from "lucide-react"
import Link from "next/link"

const Cart = () => {
    const { articlsCount, cartItems } = useCartContext()
    const [promo, setPromo] = useState("")

    const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0)

    return (
       <div>
        {
            cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <ShoppingBag size={56} className="text-ink-placeholder" />
                    <h2 className="text-xl font-bold">Votre panier est vide</h2>
                    <p className="text-ink-muted">Vous n&apos;avez pas encore ajouté d&apos;articles.</p>
                    <Link
                        href="/products"
                        className="mt-2 px-6 py-3 bg-ink text-surface rounded-lg font-medium hover:bg-ink-secondary transition-colors"
                    >
                        Voir les produits
                    </Link>
                </div>
            ) : (
                        <div>
            <div className="header">
                <h1>Mon panier</h1>
                <p className="text-ink-muted font-bold mt-3">{articlsCount} articles selectionnes</p>
            </div>

            <div className="mt-5 flex flex-col lg:flex-row gap-6 items-start">
                <div className="flex-1 w-full">
                    {cartItems.map((item) => (
                        <CartItem key={item.id} product={item} />
                    ))}
                </div>

                <div className="w-full lg:w-80 bg-surface rounded-xl p-6 lg:shrink-0">
                    <h2 className="text-lg font-bold mb-4 pb-4 border-b border-border">Resume de commande</h2>

                    <div className="flex-between mb-3">
                        <span className="text-ink-muted">Sous-total ({articlsCount})</span>
                        <span className="font-bold">{subtotal.toFixed(2)}$</span>
                    </div>

                    <div className="flex-between mb-5 pb-5 border-b border-border">
                        <span className="text-ink-muted">Livraison</span>
                        <span className="font-bold text-green-600">Gratuite</span>
                    </div>

                    <div className="flex gap-2 mb-5">
                        <input
                            type="text"
                            placeholder="Code promo"
                            value={promo}
                            onChange={(e) => setPromo(e.target.value)}
                            className="flex-1 bg-ink text-surface px-3 py-2 rounded-lg text-sm outline-none placeholder:text-ink-placeholder"
                        />
                        <button className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-surface-alt transition-colors">
                            OK
                        </button>
                    </div>

                    <div className="flex-between mb-5">
                        <span className="font-bold text-lg">Total</span>
                        <span className="font-extrabold text-xl text-primary">{subtotal.toFixed(2)}$</span>
                    </div>

                    <button
                        disabled={cartItems.length === 0}
                        className="w-full py-3 rounded-lg border border-border font-medium hover:bg-surface-alt transition-colors disabled:opacity-40 disabled:cursor-not-allowed mb-3"
                    >
                        Commander →
                    </button>

                    <div className="flex-center gap-1 text-xs text-primary underline underline-offset-2 cursor-pointer">
                        <Lock size={12} />
                        <span>Paiement securise</span>
                    </div>
                </div>
            </div>
        </div>
            )
        }
       </div>
    )
}

export default Cart
