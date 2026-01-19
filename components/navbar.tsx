"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-accent-foreground font-bold">⚡</span>
            </div>
            <span className="text-xl font-bold text-foreground">Al Abdullah Batteries</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-foreground hover:text-accent transition-colors">
              Products
            </Link>
            <Link href="/services" className="text-foreground hover:text-accent transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-foreground hover:text-accent transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-accent transition-colors">
              Contact
            </Link>
            <Link href="/faq" className="text-foreground hover:text-accent transition-colors">
              FAQ
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2">
            <Link href="/" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Home
            </Link>
            <Link href="/products" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Products
            </Link>
            <Link href="/services" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Services
            </Link>
            <Link href="/about" className="block px-4 py-2 hover:bg-muted rounded-lg">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Contact
            </Link>
            <Link href="/faq" className="block px-4 py-2 hover:bg-muted rounded-lg">
              FAQ
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
