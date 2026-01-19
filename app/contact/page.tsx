"use client"

import type React from "react"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollAnimate from "@/components/scroll-animate"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send to a backend
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 bg-linear-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4 animate-slide-in-bottom">Contact Us</h1>
          <p className="text-xl opacity-90 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
            Get in touch with our team for any inquiries or service requests
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <ScrollAnimate animation="slide-in-bottom">
              <div className="bg-card rounded-lg p-8 border border-border hover:border-accent hover:shadow-lg transition-all text-center">
                <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-bold mb-3">Location</h3>
                <p className="text-muted-foreground text-sm">Al Abdullah Battery Works, beside Maska Traders, Sreenagar colony, Allapur, Borabanda, Hyderabad Telangana 500114</p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="slide-in-bottom" delay={100}>
              <div className="bg-card rounded-lg p-8 border border-border hover:border-accent hover:shadow-lg transition-all text-center">
                <Phone className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-bold mb-3">Phone</h3>
                <p className="text-muted-foreground text-sm">+1 (555) 123-4567</p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="slide-in-bottom" delay={200}>
              <div className="bg-card rounded-lg p-8 border border-border hover:border-accent hover:shadow-lg transition-all text-center">
                <Mail className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-bold mb-3">Email</h3>
                <p className="text-muted-foreground text-sm">info@powercell.com</p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="slide-in-bottom" delay={300}>
              <div className="bg-card rounded-lg p-8 border border-border hover:border-accent hover:shadow-lg transition-all text-center">
                <Clock className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-bold mb-3">Hours</h3>
                <p className="text-muted-foreground text-sm">Mon-Fri: 9AM - 8PM</p>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <ScrollAnimate animation="slide-in-left">
              <div>
                <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-accent focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-accent focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-accent focus:outline-none transition-colors"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-accent focus:outline-none transition-colors"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-accent focus:outline-none transition-colors resize-none"
                      placeholder="Your message here..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent text-accent-foreground py-3 rounded-lg font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              </div>
            </ScrollAnimate>

            {/* Map */}
            <ScrollAnimate animation="slide-in-right" delay={200}>
              <div className="bg-card rounded-lg border border-border overflow-hidden h-full min-h-96">
                <div className="w-full h-full bg-linear-to-br from-primary/20 to-accent/20 flex flex-col items-center justify-center p-8">
                  <MapPin className="w-16 h-16 text-accent mb-4" />
                  <h3 className="text-2xl font-bold text-center mb-4">PowerCell Battery Shop</h3>
                  <p className="text-center text-muted-foreground mb-6">123 Battery Lane, Tech City, TC 12345</p>
                  <p className="text-center text-muted-foreground text-sm mb-6 max-w-sm">
                    Google Maps integration would be displayed here. For now, use the coordinates or address to find us
                    on your preferred maps application.
                  </p>
                  <a
                    href="https://maps.google.com/?q=123+Battery+Lane+Tech+City"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent text-accent-foreground px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Service Area Map</h2>
          <ScrollAnimate animation="scale-up">
            <div className="bg-card rounded-lg border border-border p-8 text-center">
              <div className="bg-linear-to-br from-primary/10 to-accent/10 rounded-lg p-12 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-accent mx-auto mb-4" />
                  <p className="text-2xl font-bold mb-2">20 km Service Radius</p>
                  <p className="text-muted-foreground max-w-md">
                    Our home service covers all areas within 20 km from our main location. Check if your address is
                    within our service area by calling us at +1 (555) 123-4567.
                  </p>
                </div>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </section>

      <Footer />
    </div>
  )
}
