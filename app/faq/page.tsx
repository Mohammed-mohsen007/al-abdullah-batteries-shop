"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ScrollAnimate from "@/components/scroll-animate"
import { ChevronDown } from "lucide-react"

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "What types of batteries do you offer?",
      answer:
        "We offer three main types: Two Wheeler Batteries for motorcycles and scooters, Four Wheeler Batteries for cars and SUVs, and Inverter Batteries for backup power. All batteries are from trusted manufacturers with excellent warranties.",
    },
    {
      question: "Do you provide home installation service?",
      answer:
        "Yes! Home service is available for Four Wheeler and Inverter Batteries within a 20 km radius of our shop. Two Wheeler Batteries are available for in-store pickup only. Our expert technicians will handle the complete installation process.",
    },
    {
      question: "What is the warranty period for your batteries?",
      answer:
        "Warranty varies by product type: Two Wheeler Batteries come with 18 months warranty, Four Wheeler Batteries with 36 months, and Inverter Batteries with 48 months. All warranties include free replacement for manufacturing defects.",
    },
    {
      question: "How long does a home installation typically take?",
      answer:
        "Most home installations are completed within 1-2 hours from the time our technicians arrive. This includes battery delivery, professional installation, comprehensive testing, and documentation handover.",
    },
    {
      question: "What should I do if my battery stops working?",
      answer:
        "Contact us immediately at +1 (555) 123-4567. If the battery is within the warranty period and has a manufacturing defect, we'll provide a free replacement. Our team will also provide troubleshooting assistance if applicable.",
    },
    {
      question: "Can I exchange my old battery with you?",
      answer:
        "Yes! We offer battery exchange programs. Bring your old battery to our shop, and we'll provide credit toward your new battery purchase. This also ensures proper recycling of the old battery.",
    },
    {
      question: "How do I book a home service appointment?",
      answer:
        "Simply call us at +1 (555) 123-4567 or fill out the contact form on our website. Provide your location, battery type needed, and preferred appointment time. We'll confirm your booking and provide an estimated arrival time.",
    },
    {
      question: "Do you offer emergency same-day service?",
      answer:
        "We do our best to accommodate emergency requests based on our technician availability. Call us immediately if you need urgent service, and we'll prioritize your appointment accordingly.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4 animate-slide-in-bottom">Frequently Asked Questions</h1>
          <p className="text-xl opacity-90 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
            Find answers to common questions about our batteries and services
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <ScrollAnimate key={index} animation="fade-in" delay={index * 50}>
                <div
                  className="border border-border rounded-lg overflow-hidden hover:border-accent transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <button className="w-full flex items-center justify-between p-6 bg-card hover:bg-muted transition-colors text-left">
                    <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                    <ChevronDown
                      size={20}
                      className={`flex-shrink-0 text-accent transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                    />
                  </button>

                  {openIndex === index && (
                    <div className="px-6 py-4 border-t border-border bg-muted/50 animate-slide-in-bottom">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  )}
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <ScrollAnimate animation="scale-up">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">Didn't find your answer?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our customer support team is ready to help you anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+15551234567"
                className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                Call Us: +1 (555) 123-4567
              </a>
              <a
                href="/contact"
                className="border-2 border-accent text-accent px-8 py-3 rounded-lg font-semibold hover:bg-accent/10 transition-all"
              >
                Contact Form
              </a>
            </div>
          </div>
        </ScrollAnimate>
      </section>

      <Footer />
    </div>
  )
}
