import React from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const {
    cart,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.productInfo}>
        <Text style={styles.name}>
          {item.name || "Unnamed Product"}
        </Text>

        <Text style={styles.price}>
          ₹{Number(item.price).toFixed(2)}
        </Text>
      </View>

      <View style={styles.quantity}>
        <TouchableOpacity
          onPress={() => decreaseQuantity(item.cartKey)}
          style={styles.action}
        >
          <Text style={styles.actionText}>-</Text>
        </TouchableOpacity>

        <Text style={styles.count}>
          {item.quantity}
        </Text>

        <TouchableOpacity
          onPress={() => increaseQuantity(item.cartKey)}
          style={styles.action}
        >
          <Text style={styles.actionText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => removeFromCart(item.cartKey)}
      >
        <Text style={styles.remove}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        My Shopping Cart 🛒
      </Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>
          Your cart is empty.
        </Text>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.cartKey}
          renderItem={renderItem}
        />
      )}

      <View style={styles.footer}>
        <Text style={styles.total}>
          Total: ₹{total.toFixed(2)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
    padding: 15,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#245C35",
    marginVertical: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  productInfo: {
    flex: 1,
  },

  name: {
    fontWeight: "bold",
    fontSize: 15,
  },

  price: {
    color: "green",
    marginTop: 5,
  },

  quantity: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
  },

  action: {
    backgroundColor: "#E5F2E5",
    padding: 9,
    borderRadius: 5,
  },

  actionText: {
    fontWeight: "bold",
  },

  count: {
    marginHorizontal: 10,
    fontWeight: "bold",
  },

  remove: {
    color: "red",
    fontSize: 12,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 17,
  },

  footer: {
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
  },

  total: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#245C35",
  },
});