"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState, useEffect, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Phone, MapPin, Clock } from "lucide-react"
import { PRODUCTS, type Product } from "@/lib/products"
import ScrollAnimate from "@/components/scroll-animate"

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"two-wheeler" | "four-wheeler" | "inverter" | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search")

  useEffect(() => {
    if (searchQuery) {
      // Find a product that matches the brand or name
      const matchingProduct = PRODUCTS.find((p) =>
        p.brand.toLowerCase() === searchQuery.toLowerCase() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      )

      if (matchingProduct) {
        setSelectedCategory(matchingProduct.category)
        // Optionally scroll to products section
        const productsSection = document.getElementById("products-grid")
        if (productsSection) {
          productsSection.scrollIntoView({ behavior: "smooth" })
        }
      }
    }
  }, [searchQuery])

  const displayProducts = useMemo(() => {
    let products = PRODUCTS

    if (selectedCategory) {
      products = products.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery && !selectedCategory) {
      // If searching but no category selected (or if we want to filter within formatted results)
      // Actually, let's keep it simple: if search query exists, we filter by it regardless of category initially?
      // But the UI design has category buttons. 
      // Let's stick to the current UI flow: Category selection drives the view.
      // The Effect above sets the category based on the search result.
      // Additionally, we might want to filter the list within that category to just the specific brand?
      products = products.filter(p => p.brand.toLowerCase() === searchQuery.toLowerCase() || p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    } else if (searchQuery && selectedCategory) {
      // If category is already selected (auto-selected by effect), filter by brand too
      products = products.filter(p => p.brand.toLowerCase() === searchQuery.toLowerCase() || p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    return products
  }, [selectedCategory, searchQuery])

  const categories = [
    { id: "two-wheeler", name: "Two Wheeler Batteries", icon: "🏍️" },
    { id: "four-wheeler", name: "Four Wheeler Batteries", icon: "🚗" },
    { id: "inverter", name: "Inverter Batteries", icon: "🔋" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4 animate-slide-in-bottom">Find Your Perfect Battery</h1>
          <p className="text-xl opacity-90 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
            Browse our available battery brands with pricing and get in touch for orders
          </p>
        </div>
      </section>

      {/* Category Selection */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Select Battery Type</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <ScrollAnimate key={category.id} type="parallax">
                <button
                  onClick={() => {
                    setSelectedCategory(category.id as "two-wheeler" | "four-wheeler" | "inverter")
                    setSelectedProduct(null)
                  }}
                  className={`p-8 rounded-lg border-2 transition-all text-left card-interactive h-full ${selectedCategory === category.id
                    ? "border-accent bg-accent/10 shadow-lg"
                    : "border-border bg-card hover:border-accent/50 hover:shadow-md"
                    }`}
                >
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{category.name}</h3>
                  <p className="text-muted-foreground text-sm">
                    {PRODUCTS.filter((p) => p.category === category.id).length} products available
                  </p>
                </button>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      {(selectedCategory || searchQuery) && (
        <section id="products-grid" className="py-20 bg-muted">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">
                {selectedCategory
                  ? categories.find((c) => c.id === selectedCategory)?.name
                  : `Search Results for "${searchQuery}"`}
              </h2>
              <p className="text-muted-foreground">
                {displayProducts.length} products available. Select a product to learn more.
              </p>
            </div>

            {displayProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayProducts.map((product, index) => (
                  <ScrollAnimate key={product.id} type="parallax" style={{ animationDelay: `${index * 50}ms` }}>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className={`h-full p-6 rounded-lg border-2 transition-all text-left group flex flex-col ${selectedProduct?.id === product.id
                        ? "border-accent bg-card shadow-lg"
                        : "border-border bg-card hover:border-accent hover:shadow-md"
                        }`}
                    >
                      {/* Product Image */}
                      <div className="w-full h-40 bg-muted rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>

                      {/* Brand */}
                      <p className="text-xs font-semibold text-accent mb-1">{product.brand}</p>

                      {/* Product Name */}
                      <h3 className="font-bold mb-3 group-hover:text-accent transition-colors line-clamp-2">
                        {product.name}
                      </h3>

                      {/* Specifications */}
                      <div className="text-xs text-muted-foreground mb-3 flex-1">
                        <ul className="space-y-1">
                          {product.specifications.slice(0, 2).map((spec, idx) => (
                            <li key={idx}>• {spec}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-border pt-3 mt-3">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-2xl font-bold text-accent">₹{product.price.toLocaleString()}</span>
                          {product.homeServiceAvailable && (
                            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded font-semibold">
                              Home Service
                            </span>
                          )}
                        </div>
                        {selectedProduct?.id === product.id && (
                          <div className="text-xs text-accent font-medium">Selected ✓</div>
                        )}
                      </div>
                    </button>
                  </ScrollAnimate>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-xl text-muted-foreground">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </section>
      )}

      {selectedProduct && (
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimate type="parallax">
              <div className="grid md:grid-cols-2 gap-8 bg-card border border-border rounded-lg p-8">
                {/* Product Image */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-full h-80 bg-muted rounded-lg mb-6 flex items-center justify-center overflow-hidden">
                    <img
                      src={selectedProduct.image || "/placeholder.svg"}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground text-center">Product Image Reference</p>
                </div>

                {/* Product Details */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-semibold text-accent mb-2">{selectedProduct.brand}</p>
                    <h2 className="text-3xl font-bold mb-4">{selectedProduct.name}</h2>
                    <p className="text-muted-foreground mb-6">{selectedProduct.description}</p>

                    <div className="mb-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                      <p className="text-sm text-muted-foreground mb-2">Pricing</p>
                      <p className="text-3xl font-bold text-accent">₹{selectedProduct.price.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        * Price is indicative. Contact us for current rates and GST details.
                      </p>
                    </div>

                    {/* Specifications */}
                    <div className="mb-6">
                      <h3 className="font-bold mb-3">Key Specifications</h3>
                      <ul className="space-y-2">
                        {selectedProduct.specifications.map((spec, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <span className="text-accent font-bold">•</span>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Home Service Badge */}
                    {selectedProduct.homeServiceAvailable && (
                      <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                        <Clock size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-green-900 text-sm">Home Service Available</p>
                          <p className="text-xs text-green-700 mt-1">Free installation & delivery within 20 km</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="tel:+919999999999"
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-all card-interactive flex-1"
                    >
                      <Phone size={20} />
                      Call Now
                    </a>
                    <a
                      href="/contact"
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-primary/10 text-primary border border-primary rounded-lg font-semibold hover:bg-primary/20 transition-all flex-1"
                    >
                      Contact Us
                    </a>
                  </div>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    <MapPin size={14} className="inline mr-1" />
                    Service available within 20 km radius
                  </p>
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}
