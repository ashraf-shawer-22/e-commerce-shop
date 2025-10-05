"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { useState } from "react"

interface Product {
  id: number
  title: string
  price: number
  image: string
  category: string
  rating?: {
    rate: number
    count: number
  }
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    setIsAdding(true)
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
    })

    // Brief delay for visual feedback
    setTimeout(() => setIsAdding(false), 500)
  }

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        <CardContent className="p-4 flex-1">
          <div className="aspect-square relative mb-4 bg-muted rounded-lg overflow-hidden">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.title}
              fill
              className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.category}</p>
            <h3 className="font-semibold text-foreground line-clamp-2 leading-snug">{product.title}</h3>

            {product.rating && (
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-medium">{product.rating.rate}</span>
                <span className="text-muted-foreground">({product.rating.count})</span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 flex items-center justify-between gap-2">
          <p className="text-2xl font-bold text-foreground">${product.price.toFixed(2)}</p>
          <Button size="sm" onClick={handleAddToCart} disabled={isAdding} className="gap-2">
            <ShoppingCart className="h-4 w-4" />
            {isAdding ? "Added!" : "Add"}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}
