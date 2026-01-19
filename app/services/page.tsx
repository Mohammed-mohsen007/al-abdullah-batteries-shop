"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollAnimate from "@/components/scroll-animate"
import { Phone, MapPin, Wrench, CheckCircle2 } from "lucide-react"

export default function ServicesPage() {
  const steps = [
    {
      number: 1,
      title: "Request Service",
      description: "Call us or visit our website to schedule a home service appointment at your preferred time.",
      icon: Phone,
    },
    {
      number: 2,
      title: "Confirmation",
      description: "We confirm your appointment and provide an estimated arrival time for our service team.",
      icon: CheckCircle2,
    },
    {
      number: 3,
      title: "Professional Installation",
      description:
        "Our expert technicians arrive with the battery and complete professional installation at your home.",
      icon: Wrench,
    },
    {
      number: 4,
      title: "Testing & Handover",
      description: "We test the battery thoroughly and provide you with warranty documentation and care instructions.",
      icon: CheckCircle2,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4 animate-slide-in-bottom">Our Services</h1>
          <p className="text-xl opacity-90 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
            Professional battery installation and support tailored to your needs
          </p>
        </div>
      </section>

      {/* Service Flow */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">How Our Service Works</h2>

          <div className="relative">
            {/* Connection Line for Desktop */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent to-transparent"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <ScrollAnimate
                    key={index}
                    animation={index % 2 === 0 ? "slide-in-bottom" : "scale-up"}
                    delay={index * 150}
                  >
                    <div className="relative">
                      {/* Step Card */}
                      <div className="bg-card rounded-lg border border-border p-8 h-full flex flex-col items-center text-center hover:border-accent hover:shadow-lg transition-all">
                        {/* Step Number Circle */}
                        <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mb-6 -mt-12 border-4 border-background">
                          <span className="text-2xl font-bold text-accent-foreground">{step.number}</span>
                        </div>

                        <Icon className="w-8 h-8 text-accent mb-4" />
                        <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </ScrollAnimate>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <ScrollAnimate animation="slide-in-left">
              <div>
                <h2 className="text-4xl font-bold mb-8">Service Features</h2>
                <ul className="space-y-4">
                  {[
                    "Free home consultation and assessment",
                    "Professional installation by certified technicians",
                    "Complete warranty coverage included",
                    "Battery testing and quality assurance",
                    "Helpful maintenance tips provided",
                    "Follow-up support guaranteed",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="text-accent mt-1 flex-shrink-0" size={20} />
                      <span className="text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="slide-in-right" delay={200}>
              <div className="bg-card rounded-lg border border-border p-8">
                <h3 className="text-2xl font-bold mb-6">Service Coverage</h3>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="text-accent" size={20} />
                      <h4 className="font-bold text-lg">Service Radius</h4>
                    </div>
                    <p className="text-muted-foreground ml-8">
                      We cover all areas within 20 km from our main shop location. Check if your address is in our
                      service area.
                    </p>
                  </div>

                  <div className="border-t border-border pt-6">
                    <h4 className="font-bold text-lg mb-3">Available Products for Home Service</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        Four Wheeler Batteries
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        Inverter Batteries
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        Emergency Jump Start (24/7)
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-border pt-6">
                    <h4 className="font-bold text-lg mb-3">Booking Information</h4>
                    <p className="text-muted-foreground">
                      Call us at <span className="font-bold text-foreground">+1 (555) 123-4567</span> or visit our
                      contact page to schedule your appointment.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Service Pricing</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                service: "Emergency Jump Start",
                price: "₹349",
                description: "Quick 24/7 service to get your vehicle running anywhere in the city",
              },
              {
                service: "Four Wheeler Battery Installation",
                price: "Free",
                description: "Includes professional installation, testing, and warranty documentation",
              },
              {
                service: "Inverter Battery Installation",
                price: "Free",
                description: "Includes setup, testing, and complete configuration assistance",
              },
            ].map((item, idx) => (
              <ScrollAnimate key={idx} animation={idx === 0 ? "slide-in-left" : "slide-in-right"} delay={idx * 200}>
                <div className="bg-card border border-border rounded-lg p-8 hover:border-accent hover:shadow-lg transition-all">
                  <h3 className="text-2xl font-bold mb-2">{item.service}</h3>
                  <p className="text-4xl font-bold text-accent mb-4">{item.price}</p>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <ScrollAnimate animation="scale-up">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Schedule Your Service?</h2>
            <p className="text-lg opacity-90 mb-8">Contact us today to book your free home installation appointment.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+15551234567"
                className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition-all inline-block"
              >
                Call Now: +1 (555) 123-4567
              </a>
              <a
                href="/contact"
                className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-all"
              >
                Use Contact Form
              </a>
            </div>
          </div>
        </ScrollAnimate>
      </section>

      <Footer />
    </div>
  )
}
