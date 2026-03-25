export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
  category: "saree" | "gents";
}

export const products: Product[] = [
  // Sarees
  {
    id: "silk-saree-1",
    name: "Silk Sarees",
    price: 8999,
    description:
      "Luxurious pure silk sarees with intricate designs and rich colors",
    image: "/assets/generated/featured-sarees-collection.dim_800x600.jpg",
    category: "saree",
  },
  {
    id: "designer-saree-1",
    name: "Designer Collection",
    price: 12999,
    description:
      "Contemporary designs blending tradition with modern aesthetics",
    image: "/assets/generated/hero-saree-banner.dim_1200x600.jpg",
    category: "saree",
  },
  {
    id: "bridal-saree-1",
    name: "Bridal Wear",
    price: 24999,
    description: "Exquisite bridal sarees for your special day",
    image: "/assets/generated/featured-sarees-collection.dim_800x600.jpg",
    category: "saree",
  },
  // Gents Clothing
  {
    id: "mens-shirt-1",
    name: "Premium Cotton Shirt",
    price: 1499,
    description:
      "Classic formal shirt in premium cotton fabric with perfect fit",
    image: "/assets/generated/mens-shirt-1.dim_800x800.jpg",
    category: "gents",
  },
  {
    id: "mens-trousers-1",
    name: "Formal Trousers",
    price: 1999,
    description: "Elegant formal trousers for office and special occasions",
    image: "/assets/generated/mens-trousers-1.dim_800x800.jpg",
    category: "gents",
  },
  {
    id: "mens-jeans-1",
    name: "Denim Jeans",
    price: 2499,
    description: "Comfortable stretch denim jeans with modern fit",
    image: "/assets/generated/mens-jeans-1.dim_800x800.jpg",
    category: "gents",
  },
  {
    id: "mens-hoodie-1",
    name: "Casual Hoodie",
    price: 1799,
    description: "Cozy fleece hoodie perfect for casual wear",
    image: "/assets/generated/mens-hoodie-1.dim_800x800.jpg",
    category: "gents",
  },
  {
    id: "mens-blazer-1",
    name: "Formal Blazer",
    price: 4999,
    description: "Sophisticated blazer for formal events and business meetings",
    image: "/assets/generated/mens-blazer-1.dim_800x800.jpg",
    category: "gents",
  },
  {
    id: "mens-kurta-1",
    name: "Traditional Kurta",
    price: 1299,
    description: "Elegant cotton kurta for traditional occasions",
    category: "gents",
  },
  {
    id: "mens-polo-1",
    name: "Polo T-Shirt",
    price: 899,
    description: "Classic polo shirt in premium pique cotton",
    category: "gents",
  },
  {
    id: "mens-chinos-1",
    name: "Casual Chinos",
    price: 1699,
    description: "Versatile chinos for smart casual occasions",
    category: "gents",
  },
];
