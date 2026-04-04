"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ShoppingCart, Star, ArrowLeft } from "lucide-react"
import { useCart } from "@/components/cart-provider"

interface Product {
  id: number
  title: string
  price: number
  image: string
  images?: string[]
  category: string
  description: string
  rating: { rate: number; count: number }
}

export default function ProductDetailPage() {
  const params = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    fetch(`/api/products/${params.id}`)
      .then((r) => r.json())
      .then((data) => setProduct(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [params.id])

  const handleAddToCart = () => {
    if (!product) return
    setIsAdding(true)
    addToCart({ id: product.id, title: product.title, price: product.price, image: product.image, category: product.category })
    setTimeout(() => setIsAdding(false), 500)
  }

  const allImages = product ? [product.image, ...(product.images?.slice(1, 4) || [])] : []

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Link>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Skeleton className="aspect-square rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-12 w-1/2" />
            </div>
          </div>
        ) : product ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="aspect-square relative bg-muted rounded-xl overflow-hidden">
                <Image src={allImages[selectedImage] || product.image} alt={product.title} fill className="object-contain p-8" />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3">
                  {allImages.map((img, i) => (
                    <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 relative rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === i ? "border-primary" : "border-border"}`}>
                      <Image src={img} alt="" fill className="object-contain p-2" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <p className="text-sm text-muted-foreground uppercase tracking-wide">{product.category}</p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{product.title}</h1>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-accent text-accent" />
                <span className="font-medium">{product.rating.rate}</span>
                <span className="text-muted-foreground">({product.rating.count} in stock)</span>
              </div>
              <p className="text-4xl font-bold text-foreground">${product.price.toFixed(2)}</p>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              <Button size="lg" onClick={handleAddToCart} disabled={isAdding} className="w-full sm:w-auto gap-2">
                <ShoppingCart className="h-5 w-5" />
                {isAdding ? "Added to Cart!" : "Add to Cart"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Product not found.</p>
            <Link href="/products"><Button className="mt-4">Back to Products</Button></Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
