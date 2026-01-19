"use client"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

interface Brand {
  name: string
  category: string
  icon: string
}

const ALL_BRANDS: Brand[] = [
  // Two Wheeler
  { name: "Amaron Two Wheeler", category: "Two Wheeler Batteries", icon: "🏍️" },
  { name: "Exide Two Wheeler", category: "Two Wheeler Batteries", icon: "🏍️" },
  { name: "Luminous Two Wheeler", category: "Two Wheeler Batteries", icon: "🏍️" },
  { name: "SF Sonic Two Wheeler", category: "Two Wheeler Batteries", icon: "🏍️" },
  { name: "Okaya Two Wheeler", category: "Two Wheeler Batteries", icon: "🏍️" },
  { name: "Microtek Two Wheeler", category: "Two Wheeler Batteries", icon: "🏍️" },
  // Four Wheeler
  { name: "Amaron Car Battery", category: "Four Wheeler Batteries", icon: "🚗" },
  { name: "Exide Car Battery", category: "Four Wheeler Batteries", icon: "🚗" },
  { name: "Luminous Car Battery", category: "Four Wheeler Batteries", icon: "🚗" },
  { name: "AC Delco Car Battery", category: "Four Wheeler Batteries", icon: "🚗" },
  { name: "Bosch Car Battery", category: "Four Wheeler Batteries", icon: "🚗" },
  { name: "SF Sonic Car Battery", category: "Four Wheeler Batteries", icon: "🚗" },
  { name: "Okaya Car Battery", category: "Four Wheeler Batteries", icon: "🚗" },
  // Inverter
  { name: "Luminous Inverter", category: "Inverter Batteries", icon: "🔋" },
  { name: "Microtek Inverter", category: "Inverter Batteries", icon: "🔋" },
  { name: "Okaya Inverter", category: "Inverter Batteries", icon: "🔋" },
  { name: "Genus Inverter", category: "Inverter Batteries", icon: "🔋" },
  { name: "Powertex Inverter", category: "Inverter Batteries", icon: "🔋" },
  { name: "Moser Baer Inverter", category: "Inverter Batteries", icon: "🔋" },
  { name: "Vertiv Inverter", category: "Inverter Batteries", icon: "🔋" },
]

export default function GlobalSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    return ALL_BRANDS.filter((brand) => brand.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [searchQuery])

  const handleSelect = (brand: Brand) => {
    setSearchQuery("")
    setIsOpen(false)
    // Navigate to products page with search query
    router.push(`/products?search=${encodeURIComponent(brand.name)}`)
  }

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
        <input
          type="text"
          placeholder="Search batteries by brand..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => searchQuery && setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && searchQuery.trim()) {
              setIsOpen(false)
              router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
            }
          }}
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </div>

      {/* Search Results Dropdown */}
      {isOpen && searchQuery && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
            {filteredResults.length > 0 ? (
              <div className="py-2">
                {filteredResults.map((brand, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelect(brand)}
                    className="w-full px-4 py-3 text-left hover:bg-accent/10 transition-colors flex items-center gap-3 group"
                  >
                    <span className="text-xl">{brand.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium text-foreground group-hover:text-accent">{brand.name}</p>
                      <p className="text-xs text-muted-foreground">{brand.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-6 text-center text-muted-foreground">
                <p>No batteries found matching "{searchQuery}"</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
