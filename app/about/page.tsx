"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollAnimate from "@/components/scroll-animate"
import { Award, Users, Heart, Zap } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Only the highest quality batteries from trusted manufacturers",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction is our top priority in every interaction",
    },
    {
      icon: Heart,
      title: "Reliability",
      description: "Trusted by thousands of customers for over 10 years",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Latest battery technology and expert service solutions",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4 animate-slide-in-bottom">About PowerCell</h1>
          <p className="text-xl opacity-90 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
            Your trusted partner in battery solutions since 2014
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollAnimate animation="slide-in-left">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  PowerCell was founded in 2014 with a simple mission: to provide reliable, high-quality battery
                  solutions to our community. What started as a small shop has grown into a trusted name in the battery
                  industry.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  Over the years, we've invested in understanding customer needs and developing services that go beyond
                  just selling batteries. Our home service option was introduced to provide convenience and professional
                  installation for our valued customers.
                </p>
                <p className="text-lg text-muted-foreground">
                  Today, we continue our commitment to excellence, innovation, and customer satisfaction. Every battery
                  we sell is backed by our promise of quality and our team of expert technicians.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="scale-up" delay={200}>
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">⚡</div>
                  <p className="text-muted-foreground">PowerCell Battery Shop</p>
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Our Core Values</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <ScrollAnimate
                  key={index}
                  animation={index % 2 === 0 ? "slide-in-bottom" : "slide-in-bottom"}
                  delay={index * 150}
                >
                  <div className="bg-card rounded-lg p-8 text-center border border-border hover:border-accent hover:shadow-lg transition-all">
                    <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </ScrollAnimate>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { stat: "5000+", label: "Happy Customers" },
              { stat: "12+", label: "Years in Business" },
              { stat: "99%", label: "Satisfaction Rate" },
              { stat: "24/7", label: "Customer Support" },
            ].map((item, idx) => (
              <ScrollAnimate key={idx} animation="scale-up" delay={idx * 150}>
                <div className="text-center">
                  <div className="text-5xl font-bold text-accent mb-2">{item.stat}</div>
                  <p className="text-lg text-muted-foreground">{item.label}</p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Our Expert Team</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Our experienced team of battery experts and technicians are dedicated to providing the best service and
            support to every customer.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
