'use client'
import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { products } from "@/src/data/products"
import ProductCard from "../ui/ProductCard"

const categories = ["All", "electronics", "jewelery", "men's clothing", "women's clothing"]

const ProductsPage = () => {
    const [search, setSearch] = useState("")
    const [activeCategory, setActiveCategory] = useState("All")

    const filtered = useMemo(() => {
        return products.filter((p) => {
            const matchesCategory = activeCategory === "All" || p.category === activeCategory
            const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
            return matchesCategory && matchesSearch
        })
    }, [search, activeCategory])

    return (
        <section className="p-4! sm:p-10!">
            <div className="flex flex-col gap-2 mb-6 sm:mb-8">
                <h1>Products</h1>
                <p className="text-ink-muted">{filtered.length} article{filtered.length !== 1 ? "s" : ""} trouvé{filtered.length !== 1 ? "s" : ""}</p>
            </div>

            <div className="mb-6 sm:mb-8">
                <div className="relative w-full sm:max-w-md">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-placeholder" />
                    <input
                        type="text"
                        placeholder="Rechercher un produit..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-surface border border-border outline-none focus:border-ink text-sm placeholder:text-ink-placeholder"
                    />
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors capitalize
                            ${activeCategory === cat
                                ? "bg-ink text-surface border-ink"
                                : "bg-surface text-ink-muted border-border hover:border-ink-muted"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="w-full flex-center">
            {filtered.length === 0 ? (
                <div className="flex flex-col items-center py-24 gap-3 text-ink-muted">
                    <Search size={48} className="text-ink-placeholder" />
                    <p className="font-medium">Aucun produit trouvé</p>
                    <p className="text-sm">Essayez un autre mot-clé ou une autre catégorie.</p>
                </div>
            ) : (
                <div className="grid--3">
                    {filtered.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}

            </div>
        </section>
    )
}

export default ProductsPage
