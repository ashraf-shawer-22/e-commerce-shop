import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/components/cart-provider"
import "@/styles/globals.css"

export const metadata: Metadata = {
  title: "Luxe Shop - Premium E-Commerce",
  description: "Discover premium quality products for your lifestyle",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <CartProvider>{children}</CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
