import AddToCartButton from "@/src/components/ui/AddToCartButton";
import { products } from "@/src/data/products";
import Image from "next/image";
import Rating from "@/src/components/ui/Rating"

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }))
}

const page = async ({params} : PageProps<"/products/[id]">) => {

    const { id } = await params;

    const product = products.find((p) => p.id === parseInt(id))

    if (!product) return <p>Product not found</p>

  return (
    <section className="flex items-center max-sm:flex-col gap-2 pb-50">
      <div className="relative detalis_left bg-ink-placeholder w-150 h-100 rounded-lg">
        <Image
          src={product.image}
          fill
          alt={product.title}
          className="object-contain object-center p-4"
        />
      </div>

      <div className="flex-1 h-100 p-3 flex flex-col justify-between">
        <span className="text-ink-muted uppercase font-extrabloder">{product.category}</span>
        <div className="product_info">
          <h1>{product.title}</h1>
          <p className="font-extrabold text-2xl text-primary mt-10">{product.price}$</p>
          <Rating rating={product.rating} />
          <p className="text-ink-muted mt-5">{product.description}</p>
        </div>
        <AddToCartButton product={product} />
      </div>
    </section>  
  )
}

export default page
