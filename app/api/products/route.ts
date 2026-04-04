export async function GET() {
  const response = await fetch("https://dummyjson.com/products?limit=100&select=id,title,price,thumbnail,category,rating,stock")
  const data = await response.json()

  const products = data.products.map((p: any) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    image: p.thumbnail,
    category: p.category,
    rating: {
      rate: p.rating,
      count: p.stock,
    },
  }))

  return Response.json(products)
}
