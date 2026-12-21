// Fake Grocery API for Lemici Assignment

const groceryNames = [
  "Milk",
  "Bread",
  "Rice",
  "Wheat Flour",
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Potato",
  "Tomato",
  "Onion",
  "Carrot",
  "Cucumber",
  "Spinach",
  "Eggs",
  "Butter",
  "Cheese",
  "Yogurt",
  "Sugar",
  "Salt",
];

const categories = [
  "Dairy",
  "Fruits",
  "Vegetables",
  "Bakery",
  "Grains",
  "Essentials",
];

// Generate 200 grocery products
export const products = Array.from({ length: 200 }, (_, index) => {
  const name = groceryNames[index % groceryNames.length];

  return {
    id: index < 5 ? index + 1 : index + 1,
    name: `${name} ${Math.floor(index / 20) + 1}`,
    category: categories[index % categories.length],
    price: index % 17 === 0 ? null : Math.floor(Math.random() * 200) + 20,
    image:
      index % 19 === 0
        ? null
        : `https://picsum.photos/seed/grocery${index}/200/200`,
    description: `Fresh and quality ${name.toLowerCase()} for your daily needs.`,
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