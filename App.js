import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { CartProvider } from "./src/context/CartContext";

import ProductListScreen from "./src/screens/ProductListScreen";

import ProductDetailScreen from "./src/screens/ProductDetailScreen";

import CartScreen from "./src/screens/CartScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Products"
          screenOptions={{
            headerStyle: {
              backgroundColor: "#245C35",
            },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: {
              fontWeight: "bold",
            },
          }}
        >
          <Stack.Screen
            name="Products"
            component={ProductListScreen}
            options={{ title: "Fresh Basket 🛒" }}
          />

          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={{ title: "Product Details" }}
          />

          <Stack.Screen
            name="Cart"
            component={CartScreen}
            options={{ title: "My Shopping Cart" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}