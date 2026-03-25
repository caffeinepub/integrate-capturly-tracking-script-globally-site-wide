import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, Sparkles, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-saree-primary/5 via-saree-accent/5 to-saree-secondary/5">
        <div className="absolute inset-0 bg-[url('/assets/generated/textile-pattern-bg.dim_400x400.jpg')] opacity-5 bg-repeat" />
        <div className="container relative py-20 md:py-32">
          <div className="text-center space-y-6 animate-in fade-in slide-in-from-top-8 duration-700">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              About{" "}
              <span className="text-saree-primary">Shivam Saree Sansar</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto md:text-xl">
              A legacy of excellence in traditional Indian attire, serving
              customers with passion and dedication since generations
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="container py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Story
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Shivam Saree Sansar began as a small family business with a
                simple vision: to bring the finest traditional Indian sarees to
                women who appreciate quality and craftsmanship. Over the years,
                we have grown into a trusted name in the textile industry.
              </p>
              <p>
                Our journey has been guided by our commitment to authenticity,
                quality, and customer satisfaction. Every saree in our
                collection is carefully selected to ensure it meets our high
                standards of excellence.
              </p>
              <p>
                Today, we continue to honor our heritage while embracing
                contemporary designs, offering a perfect blend of tradition and
                modernity to our valued customers.
              </p>
            </div>
          </div>
          <div className="relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <div className="absolute -inset-4 bg-gradient-to-r from-saree-primary/20 to-saree-accent/20 rounded-3xl blur-2xl" />
            <img
              src="/assets/generated/store-interior.dim_600x400.jpg"
              alt="Store Interior"
              className="relative rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/30 py-20 md:py-32">
        <div className="container">
          <div className="text-center space-y-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Award,
                title: "Quality",
                description:
                  "We never compromise on the quality of our products and services",
              },
              {
                icon: Heart,
                title: "Passion",
                description:
                  "Every saree is selected with love and attention to detail",
              },
              {
                icon: Users,
                title: "Customer First",
                description:
                  "Your satisfaction is our top priority and driving force",
              },
              {
                icon: Sparkles,
                title: "Authenticity",
                description:
                  "Genuine products that honor traditional craftsmanship",
              },
            ].map((value, index) => (
              <Card
                key={value.title}
                className="text-center border-2 hover:border-saree-primary/50 transition-all hover:shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-saree-primary/10 text-saree-primary mx-auto">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative animate-in fade-in slide-in-from-left-8 duration-700 order-2 lg:order-1">
            <div className="absolute -inset-4 bg-gradient-to-r from-saree-accent/20 to-saree-primary/20 rounded-3xl blur-2xl" />
            <img
              src="/assets/generated/store-owner-portrait.dim_300x400.jpg"
              alt="Store Owner"
              className="relative rounded-2xl shadow-2xl w-full h-auto max-w-md mx-auto"
            />
          </div>
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700 delay-200 order-1 lg:order-2">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Meet Our Team
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Our dedicated team brings decades of combined experience in the
                textile industry. We are passionate about helping you find the
                perfect saree for every occasion.
              </p>
              <p>
                From traditional silk sarees to contemporary designer pieces,
                our knowledgeable staff is here to guide you through our
                extensive collection and ensure you find exactly what you're
                looking for.
              </p>
              <p>
                Visit us today and experience the warmth of personalized service
                that has made Shivam Saree Sansar a beloved destination for
                saree enthusiasts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
