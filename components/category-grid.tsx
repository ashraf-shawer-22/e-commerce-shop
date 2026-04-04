import Link from "next/link"

const categories = [
  { name: "Beauty", slug: "beauty", icon: "💄" },
  { name: "Fragrances", slug: "fragrances", icon: "🌸" },
  { name: "Furniture", slug: "furniture", icon: "🛋️" },
  { name: "Groceries", slug: "groceries", icon: "🛒" },
  { name: "Smartphones", slug: "smartphones", icon: "📱" },
  { name: "Laptops", slug: "laptops", icon: "💻" },
  { name: "Men's Shirts", slug: "mens-shirts", icon: "👔" },
  { name: "Women's Dresses", slug: "womens-dresses", icon: "👗" },
]

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={`/products?category=${cat.slug}`}
          className="group bg-card border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-md transition-all duration-200"
        >
          <div className="text-4xl mb-3">{cat.icon}</div>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm">
            {cat.name}
          </h3>
        </Link>
      ))}
    </div>
  )
}
