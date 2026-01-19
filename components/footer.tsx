"use client"

import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold">⚡</span>
              </div>
              <span className="text-xl font-bold">PowerCell</span>
            </div>
            <p className="text-sm opacity-80">Premium battery solutions for all your needs.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="opacity-80 hover:opacity-100">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="opacity-80 hover:opacity-100">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/services" className="opacity-80 hover:opacity-100">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>123 Battery Lane, Tech City, TC 12345</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@powercell.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold mb-4">Business Hours</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Clock size={16} />
                <span>Mon-Fri: 9AM - 8PM</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} />
                <span>Sat: 10AM - 6PM</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} />
                <span>Sun: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2026 PowerCell Battery Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
