"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

interface ScrollAnimateProps {
  children: ReactNode
  className?: string
  type?: "parallax" | "fade" | "float" | "glow"
  style?: React.CSSProperties
  animation?: string
  delay?: number
}

export default function ScrollAnimate({ children, className = "", type = "parallax", style, animation, delay }: ScrollAnimateProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Intersection observer to detect when element is in viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Continuous scroll listener for parallax effect
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const getParallaxOffset = () => {
    if (!ref.current || !isVisible) return 0
    const element = ref.current
    const rect = element.getBoundingClientRect()
    const elementCenter = rect.top + rect.height / 2
    const viewportCenter = window.innerHeight / 2
    const distance = elementCenter - viewportCenter

    // Subtle parallax: -0.3 to 0.3 range for smooth, premium feel
    return (distance * 0.1) / 100
  }

  const parallaxStyle =
    type === "parallax"
      ? { transform: `translateY(${getParallaxOffset()}px)` }
      : type === "float"
        ? {}
        : type === "glow"
          ? {}
          : {}

  const animationClass =
    type === "float" ? "animate-float-slow" : type === "glow" ? "animate-glow-pulse" : "parallax-element"

  return (
    <div
      ref={ref}
      style={{ ...parallaxStyle, ...style }}
      className={`${animationClass} ${isVisible ? "opacity-100" : "opacity-50"} transition-opacity duration-500 ${className}`}
    >
      {children}
    </div>
  )
}
