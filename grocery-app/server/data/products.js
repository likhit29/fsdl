const products = [
  // 🍎 Fruits
  {
    id: 1,
    name: "Organic Apples",
    category: "fruits",
    price: 199,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop",
    description: "Fresh organic red apples, crisp and naturally sweet.",
    inStock: true,
    rating: 4.5
  },
  {
    id: 2,
    name: "Bananas",
    category: "fruits",
    price: 49,
    unit: "bunch",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
    description: "Ripe yellow bananas, perfect for smoothies and snacking.",
    inStock: true,
    rating: 4.3
  },
  {
    id: 3,
    name: "Strawberries",
    category: "fruits",
    price: 249,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop",
    description: "Sweet and juicy strawberries, hand-picked for freshness.",
    inStock: true,
    rating: 4.7
  },
  {
    id: 4,
    name: "Oranges",
    category: "fruits",
    price: 129,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop",
    description: "Fresh navel oranges, bursting with citrus flavor.",
    inStock: true,
    rating: 4.4
  },
  // 🥦 Vegetables
  {
    id: 5,
    name: "Broccoli",
    category: "vegetables",
    price: 89,
    unit: "head",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=300&fit=crop",
    description: "Fresh green broccoli, packed with vitamins and nutrients.",
    inStock: true,
    rating: 4.2
  },
  {
    id: 6,
    name: "Carrots",
    category: "vegetables",
    price: 45,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop",
    description: "Crunchy orange carrots, great for salads and cooking.",
    inStock: true,
    rating: 4.1
  },
  {
    id: 7,
    name: "Fresh Spinach",
    category: "vegetables",
    price: 35,
    unit: "bunch",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop",
    description: "Tender baby spinach leaves, perfect for salads and smoothies.",
    inStock: true,
    rating: 4.6
  },
  {
    id: 8,
    name: "Bell Peppers",
    category: "vegetables",
    price: 159,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=300&fit=crop",
    description: "Colorful mixed bell peppers — red, yellow, and green.",
    inStock: true,
    rating: 4.3
  },
  // 🥛 Dairy
  {
    id: 9,
    name: "Whole Milk",
    category: "dairy",
    price: 65,
    unit: "liter",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
    description: "Farm-fresh whole milk, creamy and nutritious.",
    inStock: true,
    rating: 4.5
  },
  {
    id: 10,
    name: "Greek Yogurt",
    category: "dairy",
    price: 149,
    unit: "500g",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    description: "Thick and creamy Greek yogurt, high in protein.",
    inStock: true,
    rating: 4.8
  },
  {
    id: 11,
    name: "Cheddar Cheese",
    category: "dairy",
    price: 349,
    unit: "block",
    image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&h=300&fit=crop",
    description: "Sharp cheddar cheese, aged for rich flavor.",
    inStock: true,
    rating: 4.6
  },
  {
    id: 12,
    name: "Fresh Eggs",
    category: "dairy",
    price: 89,
    unit: "dozen",
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop",
    description: "Free-range eggs from pasture-raised hens.",
    inStock: true,
    rating: 4.7
  },
  // 🍞 Bakery
  {
    id: 13,
    name: "Sourdough Bread",
    category: "bakery",
    price: 179,
    unit: "loaf",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    description: "Artisan sourdough bread with a perfect crust.",
    inStock: true,
    rating: 4.9
  },
  {
    id: 14,
    name: "Croissants",
    category: "bakery",
    price: 199,
    unit: "4-pack",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&h=300&fit=crop",
    description: "Buttery, flaky croissants baked fresh daily.",
    inStock: true,
    rating: 4.8
  },
  {
    id: 15,
    name: "Whole Wheat Bread",
    category: "bakery",
    price: 55,
    unit: "loaf",
    image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=400&h=300&fit=crop",
    description: "Nutritious whole wheat bread, high in fiber.",
    inStock: true,
    rating: 4.2
  },
  // 🥤 Beverages
  {
    id: 16,
    name: "Fresh Orange Juice",
    category: "beverages",
    price: 120,
    unit: "liter",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop",
    description: "100% pure squeezed orange juice, no added sugar.",
    inStock: true,
    rating: 4.6
  },
  {
    id: 17,
    name: "Green Tea",
    category: "beverages",
    price: 195,
    unit: "box",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=400&h=300&fit=crop",
    description: "Premium green tea bags, rich in antioxidants.",
    inStock: true,
    rating: 4.4
  },
  {
    id: 18,
    name: "Sparkling Water",
    category: "beverages",
    price: 99,
    unit: "6-pack",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=300&fit=crop",
    description: "Refreshing sparkling water with natural minerals.",
    inStock: true,
    rating: 4.1
  },
  // 🍿 Snacks
  {
    id: 19,
    name: "Mixed Nuts",
    category: "snacks",
    price: 399,
    unit: "500g",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop",
    description: "Premium roasted mixed nuts — almonds, cashews, walnuts.",
    inStock: true,
    rating: 4.7
  },
  {
    id: 20,
    name: "Granola Bars",
    category: "snacks",
    price: 249,
    unit: "6-pack",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    description: "Crunchy granola bars with oats, honey, and dried fruit.",
    inStock: true,
    rating: 4.3
  },
  {
    id: 21,
    name: "Dark Chocolate",
    category: "snacks",
    price: 159,
    unit: "bar",
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=300&fit=crop",
    description: "72% cacao dark chocolate, smooth and rich.",
    inStock: true,
    rating: 4.9
  },
  {
    id: 22,
    name: "Potato Chips",
    category: "snacks",
    price: 79,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
    description: "Crispy kettle-cooked potato chips, lightly salted.",
    inStock: true,
    rating: 4.2
  },
  {
    id: 23,
    name: "Avocados",
    category: "fruits",
    price: 299,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=300&fit=crop",
    description: "Perfectly ripe Hass avocados, creamy and delicious.",
    inStock: true,
    rating: 4.6
  },
  {
    id: 24,
    name: "Tomatoes",
    category: "vegetables",
    price: 39,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=300&fit=crop",
    description: "Vine-ripened tomatoes, perfect for salads and sauces.",
    inStock: true,
    rating: 4.3
  }
];

module.exports = products;
