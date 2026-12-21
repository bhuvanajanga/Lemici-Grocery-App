# AI Usage Log – Lemici Grocery App

## 1. Where I used AI

I used ChatGPT as a development assistant during this assignment.

AI helped me with:
- Setting up the React Native project.
- Installing React Navigation and required dependencies.
- Creating the product listing and product detail screens.
- Implementing search with debounce.
- Implementing cart functionality using React Context.
- Saving cart data using AsyncStorage.
- Handling loading, errors, and offline states.
- Reviewing and fixing bugs in the OrderList component.
- Understanding React Native errors and debugging them.

## 2. One AI suggestion that was not good enough

During development, I initially used product IDs to identify cart items.

However, the assignment intentionally includes duplicate product IDs. This approach could treat two different products as the same cart item.

I recognized this limitation and identified the need for a unique cart key for each product. This is an improvement that still needs to be implemented and tested.

## 3. How I verified AI-generated code

I did not rely only on the suggested code. I:
- Ran the application using Expo.
- Checked whether screens loaded correctly.
- Tested product listing and search.
- Tested navigation to product details.
- Tested adding products to the cart.
- Checked the application for runtime and syntax errors.
- Reviewed the suggested bug fixes.

## 4. My learning

Using AI helped me understand React Native concepts, debugging, state management, navigation, and local storage.

I learned that AI-generated code must be reviewed and tested because suggestions may have limitations or may not handle every edge case.