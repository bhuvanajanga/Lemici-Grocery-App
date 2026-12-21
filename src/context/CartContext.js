import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

const CartContext = createContext();

const STORAGE_KEY = "@lemici_cart";

// Generate a unique key for each product
const getProductKey = (product) => {
  return `${product.id}-${product.name || "unnamed"}-${product.category || "general"}`;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved cart
  useEffect(() => {
    const loadCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);

          const updatedCart = parsedCart.map((item) => ({
            ...item,
            cartKey: item.cartKey || getProductKey(item),
          }));

          setCart(updatedCart);
        }
      } catch (error) {
        console.log("Unable to load cart:", error);
      } finally {
        setLoaded(true);
      }
    };

    loadCart();
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    if (!loaded) return;

    const saveCart = async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(cart)
        );
      } catch (error) {
        console.log("Unable to save cart:", error);
      }
    };

    saveCart();
  }, [cart, loaded]);

  // Add product
  const addToCart = (product) => {
    if (
      product.price == null ||
      !Number.isFinite(Number(product.price))
    ) {
      return;
    }

    const cartKey = getProductKey(product);

    setCart((previous) => {
      const existing = previous.find(
        (item) => item.cartKey === cartKey
      );

      if (existing) {
        return previous.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previous,
        {
          ...product,
          cartKey,
          quantity: 1,
        },
      ];
    });
  };

  // Increase quantity
  const increaseQuantity = (cartKey) => {
    setCart((previous) =>
      previous.map((item) =>
        item.cartKey === cartKey
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (cartKey) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeFromCart = (cartKey) => {
    setCart((previous) =>
      previous.filter((item) => item.cartKey !== cartKey)
    );
  };

  // Calculate total safely
  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        loaded,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);