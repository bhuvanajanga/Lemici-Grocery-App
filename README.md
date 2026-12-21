# Lemici Grocery App

A React Native grocery shopping application developed as part of the Lemici React Native Intern Assignment.

## Features

- Product listing with pagination.
- Pull-to-refresh functionality.
- Debounced product search.
- Product detail screen.
- Add products to cart.
- Increase and decrease cart quantities.
- Automatic cart total calculation.
- Cart persistence using AsyncStorage.
- Loading, error, and empty states.
- Offline detection and cached product display.
- Simulated API with delays and random failures.

## Technologies Used

- React Native
- Expo
- JavaScript
- React Navigation
- React Context API
- AsyncStorage
- NetInfo

## Project Structure

```text
Lemici-Grocery-App/
├── src/
│   ├── api/
│   │   └── products.js
│   ├── components/
│   ├── context/
│   │   └── CartContext.js
│   └── screens/
│       ├── ProductListScreen.js
│       ├── ProductDetailScreen.js
│       └── CartScreen.js
├── OrderList.fixed.jsx
├── BUGFIX.md
├── DECISIONS.md
├── AI_LOG.md
├── App.js
└── README.md
```

## Installation and Running

1. Install dependencies:

   npm install

2. Start the Expo development server:

   npx expo start

3. Scan the QR code using Expo Go to run the application on an Android device.

## Notes

The product API is simulated locally and generates 200 grocery products. It includes artificial network delays, random failures, and intentionally imperfect product data.

`OrderList.fixed.jsx` contains the corrected component for Part 2 of the assignment.

## Future Improvements

- Improve cart handling for duplicate product IDs.
- Add automated unit tests.
- Improve offline synchronization.
- Add product sorting and filtering.
- Improve the overall user experience.