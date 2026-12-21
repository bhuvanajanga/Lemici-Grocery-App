import React from "react";
import { useCart } from "../context/CartContext";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();

  const price = product.price;

  return (
    <ScrollView style={styles.container}>
      {product.image ? (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={{ fontSize: 60 }}>🛒</Text>
          <Text>Image unavailable</Text>
        </View>
      )}

      <View style={styles.details}>
        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.category}>
          Category: {product.category}
        </Text>

        <Text style={styles.price}>
          {price !== null && price !== undefined
            ? `₹${price}`
            : "Price unavailable"}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        

        
       <TouchableOpacity
  style={styles.button}
  onPress={() => {
    addToCart(product);
    navigation.navigate("Cart");
  }}
>
  <Text style={styles.buttonText}>Add to Cart</Text>
</TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Back to Products</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },

  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },

  placeholder: {
    height: 280,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E8F0E8",
  },

  details: {
    padding: 20,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#245C35",
  },

  category: {
    fontSize: 16,
    color: "#777",
    marginTop: 10,
  },

  price: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#258044",
    marginTop: 15,
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 15,
    color: "#555",
  },

  button: {
    backgroundColor: "#258044",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  backButton: {
    padding: 15,
    alignItems: "center",
  },

  backText: {
    color: "#258044",
    fontWeight: "bold",
  },
});