import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    "id": 1,
    "name": "SHUFFLE BACKPACK",
    "price": 55,
    "category": "bags",
    "image": "https://www.mheecha.com/mc/wp-content/uploads/2022/12/front_black_grey.jpg",
    "description": "Stylish and durable backpack for everyday use."
  },
  {
    "id": 2,
    "name": "MacBook AIR M4",
    "price": 900,
    "category": "electronics",
    "image": "https://xovvdk.infiniteuploads.cloud/2025/06/apple-macbook-air-lineup-250305.jpg",
    "description": "Powerful laptop for work, study and entertainment."
  },
  {
    "id": 3,
    "name": "Headphones",
    "price": 99,
    "category": "electronics",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    "description": "High-quality headphones with clear sound."
  },
  {
    "id": 4,
    "name": "Nike Blazer Mid '77",
    "price": 100,
    "category": "shoes",
    "image": "https://static.nike.com/a/images/t_default/2e804831-c1b5-4ae7-a88e-40b47b6e7b58/NIKE+BLAZER+MID+%2777+%28GS%29.png",
    "description": "Classic Nike Blazer Mid '77 sneaker with vintage style."
  },
  {
    "id": 5,
    "name": "T-Shirt",
    "price": 25,
    "category": "fashion",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    "description": "Comfortable cotton T-shirt for everyday wear."
  },
  {
    "id": 6,
    "name": "Fitness Tracker",
    "price": 120,
    "category": "electronics",
    "image": "https://www.hustleclub.co.in/cdn/shop/files/1-2026-06-14T002707.890.png",
    "description": "The WHOOP CR7 fitness band pairs the screenless WHOOP 5.0 / MG biometric tracker"
  },
  {
    "id": 8,
    "name": "Jacket",
    "price": 85,
    "category": "fashion",
    "image": "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    "description": "Warm and stylish jacket."
  },
  {
    "id": 9,
    "name": "Iphone 18 promax",
    "price": 1299,
    "category": "mobiles",
    "image": "https://cdn2.blanxer.com/uploads/682feff88c633f25b4c7ce32/product_image-apple-iphpne-18-pro-max-burgundy-8314.webp",
    "description": "Modern smartphone with powerful performance."
  },
  {
    "id": 10,
    "name": "Playstation Controller",
    "price": 59,
    "category": "gaming",
    "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80",
    "description": "Comfortable controller for gaming."
  },
  {
    "id": 11,
    "name": "Modern Chair",
    "price": 150,
    "category": "home",
    "image": "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
    "description": "Comfortable modern chair for home or office."
  },
  {
    "id": 12,
    "name": "Leather Bag",
    "price": 200,
    "category": "bags",
    "image": "https://cdn.media.amplience.net/i/frasersdev/70310403_o_a2.jpg?v=20250821163748",
    "description": "Premium leather bag with stylish design."
  },
  {
    "id": 13,
    "name": "Hoodie",
    "price": 45,
    "category": "fashion",
    "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    "description": "Soft and warm hoodie for everyday wear."
  },
  {
    "id": 14,
    "name": "CR7 Jersey",
    "price": 60,
    "category": "fashion",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEyrBamWW2lzktZlsZ6XIF4oD9uo7uM_wAsD44jKbouaIaJOs33J2_2F4&s=10",
    "description": "Cristiano Ronaldo jersey"
  }
];

for (const product of products) {
  await prisma.product.upsert({
    where: { id: product.id },
    update: product,
    create: product,
  });
}

console.log("Seeded " + products.length + " products");
await prisma.$disconnect();
