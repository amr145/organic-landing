"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Leaf, Shield, Heart, Award, Star, Play } from "lucide-react"

export default function OrganicLandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState({})

  const heroSlides = [
    {
      image: "/lush-green-organic-farm-with-morning-sunlight.jpg",
      title: "Pure Nature, Pure Life",
      subtitle: "Discover the power of organic living",
    },
    {
      image: "/organic-vegetables-growing-in-rich-soil.jpg",
      title: "From Earth to You",
      subtitle: "Sustainably grown, naturally pure",
    },
    {
      image: "/peaceful-organic-garden-with-butterflies.jpg",
      title: "Harmony with Nature",
      subtitle: "Where wellness meets sustainability",
    },
  ]

  const products = [
    {
      id: 1,
      name: "Organic Superfood Blend",
      price: "$49.99",
      image: "/organic-superfood-powder-in-glass-jar.jpg",
      description: "Premium blend of organic superfoods",
    },
    {
      id: 2,
      name: "Pure Essential Oils",
      price: "$34.99",
      image: "/organic-essential-oil-bottles-with-lavender.jpg",
      description: "100% pure, therapeutic grade oils",
    },
    {
      id: 3,
      name: "Herbal Tea Collection",
      price: "$24.99",
      image: "/organic-herbal-tea-collection-in-wooden-box.jpg",
      description: "Handpicked organic herbs and teas",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      image: "/happy-woman-with-natural-makeup.jpg",
      text: "These products have transformed my daily wellness routine. I feel more energized and connected to nature.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      image: "/smiling-man-in-casual-organic-cotton-shirt.jpg",
      text: "The quality is exceptional. You can truly taste the difference that organic farming makes.",
      rating: 5,
    },
    {
      name: "Emma Rodriguez",
      image: "/woman-holding-organic-vegetables.jpg",
      text: "Finally found a brand that aligns with my values. Sustainable, pure, and effective.",
      rating: 5,
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll("[id]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                className="w-full h-full object-cover parallax-bg"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div className="max-w-4xl animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">{heroSlides[currentSlide].title}</h1>
            <p className="text-xl md:text-2xl mb-8 text-pretty opacity-90">{heroSlides[currentSlide].subtitle}</p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg rounded-full"
            >
              Discover Our Story
            </Button>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Product Journey Section */}
      <section id="journey" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible.journey ? "animate-fade-in-up" : "opacity-0"}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Journey to Purity</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              From sustainable farms to your doorstep, every step is crafted with care and respect for nature.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Leaf className="w-12 h-12 text-secondary" />,
                title: "Sustainable Source",
                description:
                  "We partner with certified organic farms that practice regenerative agriculture, nurturing the soil for future generations.",
              },
              {
                icon: <Shield className="w-12 h-12 text-secondary" />,
                title: "Pure Production",
                description:
                  "Our state-of-the-art facilities maintain the highest standards, preserving the natural integrity of every ingredient.",
              },
              {
                icon: <Heart className="w-12 h-12 text-secondary" />,
                title: "Wellness Benefits",
                description:
                  "Experience the transformative power of pure, organic nutrition that nourishes your body and soul.",
              },
            ].map((step, index) => (
              <Card
                key={index}
                className={`p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 ${isVisible.journey ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="pt-6">
                  <div
                    className="mb-6 flex justify-center animate-parallax-float"
                    style={{ animationDelay: `${index * 1000}ms` }}
                  >
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground text-pretty">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible.products ? "animate-fade-in-up" : "opacity-0"}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Featured Products</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Discover our carefully curated selection of premium organic products.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card
                key={product.id}
                className={`group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${isVisible.products ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <p className="text-2xl font-bold mb-2">{product.price}</p>
                      <Button className="bg-white text-black hover:bg-white/90">Quick Buy</Button>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-muted-foreground">{product.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible["why-choose"] ? "animate-fade-in-up" : "opacity-0"}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Why Choose Pure Nature</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              We're committed to delivering the highest quality organic products with complete transparency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "100% Natural",
                description: "No synthetic additives or preservatives",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "No Chemicals",
                description: "Free from harmful pesticides and chemicals",
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Certified Organic",
                description: "USDA certified organic standards",
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Sustainable Farming",
                description: "Supporting regenerative agriculture",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className={`text-center ${isVisible["why-choose"] ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm text-pretty">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible.testimonials ? "animate-fade-in-up" : "opacity-0"}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Real stories from people who've transformed their lives with our organic products.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${isVisible.testimonials ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic text-pretty">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="final-cta" className="py-20 px-4 bg-gradient-to-r from-secondary/20 to-accent/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`${isVisible["final-cta"] ? "animate-fade-in-up" : "opacity-0"}`}>
            <Badge className="mb-6 bg-destructive text-destructive-foreground px-4 py-2 text-sm">
              Limited Time Offer
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Start Your Organic Journey Today</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Get 25% off your first order and free shipping on orders over $75. Join thousands who've already
              transformed their wellness routine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg rounded-full"
              >
                Shop Now - 25% Off
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg rounded-full bg-transparent">
                <Play className="w-5 h-5 mr-2" />
                Watch Our Story
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              *Offer expires in 48 hours. Free shipping on orders over $75.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Pure Nature</h3>
              <p className="text-sm opacity-80 text-pretty">
                Committed to bringing you the purest organic products from sustainable farms around the world.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Superfoods</li>
                <li>Essential Oils</li>
                <li>Herbal Teas</li>
                <li>Supplements</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>About Us</li>
                <li>Our Farms</li>
                <li>Sustainability</li>
                <li>Certifications</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Contact Us</li>
                <li>FAQ</li>
                <li>Shipping</li>
                <li>Returns</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 Pure Nature. All rights reserved. Made with love for the planet.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
