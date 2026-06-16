import { products } from "@/src/data/products";
import { Product } from "@/src/types";
import Image from "next/image";

const page = async ({params} : PageProps<"/products/[id]">) => {

    const { id } = await params;

    const product: Product = products.find((p) => p.id === parseInt(id)) 

  return (
    <section className="flex items-center">
      <div className="relative detalis_left bg-ink-placeholder w-150 h-100 rounded-lg">
        <Image
          src={product.image}
          fill
          alt={product.title}
          className="object-contain object-center p-4"
        />
      </div>
    </section>
  )
}

export default page
