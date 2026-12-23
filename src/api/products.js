// Fake Grocery API for Lemici Assignment

// Product-specific image mapping
const productImages = {
  Milk: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300",
  Bread: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300",
  Rice: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300",
  "Wheat Flour": "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=300",
  Apple: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300",
  Banana: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300",
  Orange: "https://images.unsplash.com/photo-1547514701-42782101795e?w=300",
  Mango: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=300",
  Potato: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300",
  Tomato: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300",
  Onion: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300",
  Carrot: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300",
  Cucumber: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=300",
  Spinach: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300",
  Eggs: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=300",
  Butter: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300",
  Cheese: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300",
  Yogurt: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300",
  Sugar: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=300",
  Salt: "https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=300",
};

const groceryProducts = [
  { name: "Milk", category: "Dairy" },
  { name: "Bread", category: "Bakery" },
  { name: "Rice", category: "Grains" },
  { name: "Wheat Flour", category: "Grains" },
  { name: "Apple", category: "Fruits" },
  { name: "Banana", category: "Fruits" },
  { name: "Orange", category: "Fruits" },
  { name: "Mango", category: "Fruits" },
  { name: "Potato", category: "Vegetables" },
  { name: "Tomato", category: "Vegetables" },
  { name: "Onion", category: "Vegetables" },
  { name: "Carrot", category: "Vegetables" },
  { name: "Cucumber", category: "Vegetables" },
  { name: "Spinach", category: "Vegetables" },
  { name: "Eggs", category: "Dairy" },
  { name: "Butter", category: "Dairy" },
  { name: "Cheese", category: "Dairy" },
  { name: "Yogurt", category: "Dairy" },
  { name: "Sugar", category: "Essentials" },
  { name: "Salt", category: "Essentials" },
];

// Generate 200 grocery products
export const products = Array.from({ length: 200 }, (_, index) => {
  const item = groceryProducts[index % groceryProducts.length];

  return {
    id: index + 1,
    name: `${item.name} ${Math.floor(index / 20) + 1}`,
    category: item.category,
    price: index % 17 === 0
      ? null
      : Math.floor(Math.random() * 200) + 20,

    // Preserve deliberately missing images for assignment testing
    image: index % 19 === 0
      ? null
      : productImages[item.name],

    description: `Fresh and quality ${item.name.toLowerCase()} for your daily needs.`,
  };
});

// Introduce duplicate IDs deliberately
products[50].id = products[49].id;
products[100].id = products[99].id;

// Random API delay
const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Simulate API behaviour
const simulateRequest = async (searchQuery = "") => {
  const randomDelay = Math.floor(Math.random() * 1200) + 300;

  // Shorter searches take longer
  const searchDelay =
    searchQuery.length > 0
      ? Math.max(0, (4 - searchQuery.length) * 250)
      : 0;

  await delay(randomDelay + searchDelay);

  // 15% chance of failure
  if (Math.random() < 0.15) {
    throw new Error("Something went wrong. Please try again.");
  }
};

// Get products with pagination
export const getProducts = async (page = 1) => {
  await simulateRequest();

  const pageSize = 20;
  const startIndex = (page - 1) * pageSize;

  const result = products.slice(startIndex, startIndex + pageSize);

  return {
    products: result,
    page,
    hasMore: startIndex + pageSize < products.length,
  };
};

// Search products
export const searchProducts = async (query) => {
  await simulateRequest(query);

  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return products.filter((product) =>
    product.name.toLowerCase().includes(normalizedQuery)
  );
};