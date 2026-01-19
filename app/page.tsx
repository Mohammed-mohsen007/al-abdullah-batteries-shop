"use client"

import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollAnimate from "@/components/scroll-animate"
import GlobalSearch from "@/components/global-search"
import { ArrowRight, Zap, Truck, Shield } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/80 pt-20 pb-10">
        <div className="absolute inset-0 opacity-10">
          <ScrollAnimate type="parallax">
            <div className="absolute top-20 right-20 w-72 h-72 bg-accent rounded-full blur-3xl animate-float-slow"></div>
          </ScrollAnimate>
          <ScrollAnimate type="parallax">
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary rounded-full blur-3xl animate-float-slow"></div>
          </ScrollAnimate>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollAnimate type="parallax" className="relative z-50 md:hidden">
            <div className="mb-8 mt-8">
              <GlobalSearch />
            </div>
          </ScrollAnimate>
          <ScrollAnimate type="parallax">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-float-slow">
              Power Your Life
            </h1>
          </ScrollAnimate>
          <ScrollAnimate type="parallax">
            <p className="text-xl sm:text-2xl text-primary-foreground/90 mb-8 animate-float-slow">
              Premium battery solutions trusted by thousands. Fast, reliable, and backed by expert service.
            </p>
          </ScrollAnimate>

          <ScrollAnimate type="parallax" className="relative z-50 hidden md:block">
            <div className="mb-12">
              <GlobalSearch />
            </div>
          </ScrollAnimate>

          <ScrollAnimate type="parallax">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold card-interactive"
              >
                Shop Now
              </Link>
              <Link
                href="/contact"
                className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-all card-interactive"
              >
                Get Service
              </Link>
            </div>

            <div className="mt-8 inline-block animate-pulse">
              <Link href="/services" className="flex items-center gap-2 bg-red-500/20 text-white px-4 py-2 rounded-full border border-red-500/50 hover:bg-red-500/30 transition-colors pointer-events-auto">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                <span className="text-sm font-semibold">24/7 Emergency Jump Start Available</span>
              </Link>
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimate type="parallax">
            <h2 className="text-4xl font-bold text-center mb-16">Why Choose PowerCell?</h2>
          </ScrollAnimate>

          <div className="grid md:grid-cols-3 gap-8">
            <ScrollAnimate type="parallax">
              <div className="bg-card p-8 rounded-lg border border-border card-interactive animate-glow-pulse">
                <Zap className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
                <p className="text-muted-foreground">
                  Industry-leading batteries with extended warranty and guaranteed performance.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate type="float">
              <div className="bg-card p-8 rounded-lg border border-border card-interactive">
                <Truck className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-3">Home Service Available</h3>
                <p className="text-muted-foreground">
                  Free home installation for 4-wheeler and inverter batteries within 20km radius.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate type="parallax">
              <div className="bg-card p-8 rounded-lg border border-border card-interactive animate-glow-pulse">
                <Shield className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-3">Expert Support</h3>
                <p className="text-muted-foreground">24/7 customer support from experienced battery professionals.</p>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimate type="parallax">
            <h2 className="text-4xl font-bold text-center mb-16">Our Products</h2>
          </ScrollAnimate>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Two Wheeler Batteries",
                icon: "🏍️",
                description: "Lightweight, durable batteries for motorcycles and scooters",
              },
              {
                name: "Four Wheeler Batteries",
                icon: "🚗",
                description: "High-capacity batteries with home installation service",
              },
              { name: "Inverter Batteries", icon: "🔋", description: "Long backup batteries for your home and office" },
            ].map((product, index) => (
              <ScrollAnimate key={index} type={index === 1 ? "float" : "parallax"}>
                <Link href="/products" className="group">
                  <div className="bg-card rounded-lg overflow-hidden border border-border card-interactive">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-12 text-center">
                      <div className="text-5xl mb-4">{product.icon}</div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                      <div className="flex items-center justify-center gap-2 text-accent font-semibold">
                        Explore <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <ScrollAnimate type="parallax">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-12 text-center text-primary-foreground card-interactive animate-glow-pulse">
            <h2 className="text-4xl font-bold mb-4">Ready for Reliable Power?</h2>
            <p className="text-lg opacity-90 mb-8">Get your battery today or schedule a home service appointment.</p>
            <Link
              href="/contact"
              className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold card-interactive"
            >
              Get Started Today
            </Link>
          </div>
        </ScrollAnimate>
      </section>

      <Footer />
    </div>
  )
}
