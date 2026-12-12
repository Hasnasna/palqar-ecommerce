
const initialProducts = [
  // Mobiles
  { id: 1, name: "Samsung Galaxy Smartphone", price: 24999, category: "Mobiles", rating: 4.4, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
  { id: 2, name: "iPhone 15", price: 49999, category: "Mobiles", rating: 4.6, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500" },
  { id: 3, name: "Redmi Note Smartphone", price: 14999, category: "Mobiles", rating: 4.3, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500" },

  // Laptops
  { id: 4, name: "HP Pavilion Laptop", price: 55999, category: "Laptops", rating: 4.3, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { id: 5, name: "Dell Inspiron Laptop", price: 62999, category: "Laptops", rating: 4.5, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500" },
  { id: 6, name: "Lenovo IdeaPad Laptop", price: 45999, category: "Laptops", rating: 4.2, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },

  // Audio
  { id: 7, name: "Wireless Headphones", price: 1499, category: "Audio", rating: 4.3, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 8, name: "Bluetooth Speaker", price: 999, category: "Audio", rating: 4.2, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
  { id: 9, name: "Wireless Earbuds", price: 1999, category: "Audio", rating: 4.4, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500" },

  // Watches
  { id: 10, name: "Smart Watch", price: 1999, category: "Watches", rating: 4.2, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { id: 11, name: "Digital Sports Watch", price: 1299, category: "Watches", rating: 4.1, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" },
  { id: 12, name: "Classic Analog Watch", price: 2499, category: "Watches", rating: 4.5, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500" },

  // Fashion
  { id: 13, name: "Men's Casual T-Shirt", price: 599, category: "Fashion", rating: 4.2, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { id: 14, name: "Women's Kurti", price: 899, category: "Fashion", rating: 4.3, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=500" },
  { id: 15, name: "Denim Jeans", price: 1299, category: "Fashion", rating: 4.4, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500" },

  // Footwear
  { id: 16, name: "Running Shoes", price: 1799, category: "Footwear", rating: 4.4, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 17, name: "Casual Sneakers", price: 1499, category: "Footwear", rating: 4.3, image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500" },
  { id: 18, name: "Comfort Sandals", price: 699, category: "Footwear", rating: 4.1, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500" },

  // Beauty
  { id: 19, name: "Face Wash", price: 249, category: "Beauty", rating: 4.2, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500" },
  { id: 20, name: "Moisturizer", price: 399, category: "Beauty", rating: 4.4, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
  { id: 21, name: "Sunscreen", price: 349, category: "Beauty", rating: 4.3, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500" },

  // Home
  { id: 22, name: "Table Lamp", price: 799, category: "Home", rating: 4.3, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
  { id: 23, name: "Electric Kettle", price: 1199, category: "Home", rating: 4.2, image: "https://images.unsplash.com/photo-1594213114663-d94db9b1719b?w=500" },
  { id: 24, name: "Bedsheet Set", price: 999, category: "Home", rating: 4.1, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500" },

  // Gaming
  { id: 25, name: "Gaming Mouse", price: 799, category: "Gaming", rating: 4.4, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" },
  { id: 26, name: "Gaming Keyboard", price: 1499, category: "Gaming", rating: 4.5, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
  { id: 27, name: "Game Controller", price: 1299, category: "Gaming", rating: 4.3, image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=500" },

  // Accessories
  { id: 28, name: "Laptop Backpack", price: 999, category: "Accessories", rating: 4.2, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { id: 29, name: "USB-C Charger", price: 699, category: "Accessories", rating: 4.3, image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500" },
  { id: 30, name: "Power Bank", price: 1499, category: "Accessories", rating: 4.4, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500" }
];

export default initialProducts;
