import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Shirt, Gem, Laptop } from "lucide-react"

const categories = [
  {
    name: "Men's Clothing",
    slug: "men's clothing",
    icon: Shirt,
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    name: "Women's Clothing",
    slug: "women's clothing",
    icon: Shirt,
    color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  },
  {
    name: "Jewelry",
    slug: "jewelery",
    icon: Gem,
    color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  {
    name: "Electronics",
    slug: "electronics",
    icon: Laptop,
    color: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
]

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((category) => {
        const Icon = category.icon
        return (
          <Link key={category.slug} href={`/products?category=${category.slug}`}>
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-8 text-center">
                <div
                  className={`inline-flex p-4 rounded-full ${category.color} mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-lg text-foreground">{category.name}</h3>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
