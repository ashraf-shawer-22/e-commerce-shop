export async function GET(_: Request, { params }: { params: { id: string } }) {
  const response = await fetch(`https://dummyjson.com/products/${params.id}`)
  const p = await response.json()

  const product = {
    id: p.id,
    title: p.title,
    price: p.price,
    image: p.thumbnail,
    images: p.images,
    category: p.category,
    description: p.description,
    rating: {
      rate: p.rating,
      count: p.stock,
    },
  }

  return Response.json(product)
}
