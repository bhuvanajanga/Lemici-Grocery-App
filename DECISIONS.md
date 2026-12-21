# DECISIONS – Lemici Grocery App

## 1. How does search work?

When the user types "mil", the search function waits for 500 milliseconds before sending a request. This debounce reduces unnecessary API calls. The search API returns matching products, and a request ID helps prevent an older response from replacing newer search results. The logic is implemented in `src/screens/ProductListScreen.js`, inside `handleSearch`.

## 2. Where does the cart state live?

The cart state lives in React Context inside `src/context/CartContext.js`. I used Context so different screens can access and update the same cart. AsyncStorage saves the cart locally so it can remain available after restarting the app. If saving fails, the error is logged, although the current in-memory cart remains usable.

## 3. What did you do about duplicate product IDs?

The product list uses both the product ID and its list index in the FlatList key to avoid duplicate list keys. However, the current cart logic identifies products using only their IDs, so duplicate IDs can cause products to be treated as the same cart item. I would improve this by introducing a unique cart key for each product.

## 4. Why did you use FlatList?

I used FlatList because it renders long lists efficiently.

Important props:
- `data`: Supplies the product data.
- `renderItem`: Displays each product.
- `numColumns`: Displays products in two columns.
- `keyExtractor`: Provides a unique key for each displayed item.
- `onEndReached`: Loads the next page when the user scrolls near the bottom.
- `onEndReachedThreshold`: Controls when the next page starts loading.
- `refreshControl`: Supports pull-to-refresh.

## 5. What would slow down first with 10,000 products?

Rendering and searching through a large number of products could become slower. I would measure performance using React Native development tools and monitor rendering and API response times. I would consider server-side search, pagination, and optimizing unnecessary re-renders.

## 6. Describe one bug you faced while building the app.

I faced a React Navigation error saying that the Products screen component was invalid. I checked the screen imports, file paths, and default exports. I corrected the component connection in `App.js`, and the navigation started working.

## 7. What would you change with one more week?

I would improve cart handling for duplicate product IDs, add unit tests for search and cart operations, improve error and offline handling, and refine the app's user interface.