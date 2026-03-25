import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Heart,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

export default function HomePage() {
  const highlights = [
    {
      icon: Star,
      title: "Premium Quality",
      description: "Handpicked fabrics and finest craftsmanship",
    },
    {
      icon: Heart,
      title: "Traditional & Modern",
      description: "Perfect blend of heritage and contemporary style",
    },
    {
      icon: Users,
      title: "Trusted by Thousands",
      description: "Serving customers with excellence since years",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saree-primary/5 via-saree-accent/5 to-saree-secondary/5">
        <div className="absolute inset-0 bg-[url('/assets/generated/textile-pattern-bg.dim_400x400.jpg')] opacity-5 bg-repeat" />
        <div className="container relative py-20 md:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="inline-flex items-center gap-2 rounded-full bg-saree-primary/10 px-4 py-2 text-sm font-medium text-saree-primary">
                <Sparkles className="h-4 w-4" />
                <span>Premium Collection 2026</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Elegance in Every
                <span className="block text-saree-primary mt-2">Thread</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl max-w-xl">
                Discover the finest collection of traditional sarees and gents
                clothing. Where heritage meets modern elegance.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-saree-primary hover:bg-saree-primary/90 text-white group"
                >
                  <Link to="/shop">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
              <div className="absolute -inset-4 bg-gradient-to-r from-saree-primary/20 to-saree-accent/20 rounded-3xl blur-2xl" />
              <img
                src="/assets/generated/hero-saree-banner.dim_1200x600.jpg"
                alt="Beautiful Saree Collection"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="container py-20 md:py-32">
        <div className="text-center space-y-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the perfect combination of quality, tradition, and style
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {highlights.map((highlight) => (
            <Card
              key={highlight.title}
              className="group overflow-hidden border-2 hover:border-saree-primary/50 transition-all hover:shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-700"
            >
              <CardContent className="p-6 space-y-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-saree-primary/10 text-saree-primary group-hover:bg-saree-primary group-hover:text-white transition-all mx-auto">
                  <highlight.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <img
            src="/assets/generated/featured-sarees-collection.dim_800x600.jpg"
            alt="Featured Collection"
            className="rounded-2xl shadow-2xl mx-auto max-w-4xl w-full h-auto mb-8"
          />
          <Button
            asChild
            size="lg"
            className="bg-saree-primary hover:bg-saree-primary/90 text-white group"
          >
            <Link to="/shop">
              Browse Full Collection
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-br from-saree-primary to-saree-accent text-white">
        <div className="container py-20 md:py-32">
          <div className="text-center space-y-8 animate-in fade-in zoom-in-95 duration-700">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Ready to Find Your Perfect Style?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Visit our store or get in touch with us to explore our complete
              collection
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="group">
                <Link to="/contact">
                  Contact Us Today
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30"
              >
                <Link to="/shop">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Start Shopping
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
