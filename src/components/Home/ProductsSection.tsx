import Link from "next/link"
import Icon from "../ui/Icon"
import { ArrowRight } from "lucide-react"
import ProductCard from "../ui/ProductCard"
import { products } from "@/src/data/products"

const ProductsSection = () => {
  const featuredProducts = products.slice(0, 8)

  return (
    <section className='ProductsSection flex flex-col items-center'>
        <div className="flex-between mb-10 w-full">
            <h2 className="text-ink-muted text-lg font-extrabold">Products</h2>
            <Link href="/products" className="flex items-center gap-2 font-bold text-primary hover:text-primary-hover">
               all Products
               <Icon icon={ArrowRight} />
            </Link>
        </div>

        <div className="grid--3">
            {
                featuredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))
            }
        </div>
    </section>
  )
}

export default ProductsSection
