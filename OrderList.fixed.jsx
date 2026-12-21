import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

export default function OrderList({ userId }) {
  const [orders, setOrders] = useState([]);
  const [query, setQuery] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch orders whenever userId changes
  useEffect(() => {
    if (!userId) {
      setOrders([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchOrders = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.example.com/users/${userId}/orders`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load orders.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid order data.");
        }

        setOrders(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    return () => controller.abort();
  }, [userId]);

  // Timer with cleanup and functional state update
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Remove order without mutating original state
  const removeOrder = (orderId) => {
    setOrders((previous) =>
      previous.filter((order) => order.id !== orderId)
    );
  };

  // Increase quantity only once
  const addTwo = (order) => {
    setOrders((previous) =>
      previous.map((item) =>
        item.id === order.id
          ? {
              ...item,
              qty: (Number(item.qty) || 0) + 1,
            }
          : item
      )
    );
  };

  // Case-insensitive search
  const filtered = orders.filter((order) =>
    (order.name || "")
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Orders</Text>

      <TextInput
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        placeholder="Search orders..."
      />

      <Text style={styles.timer}>
        Open for {seconds}s
      </Text>

      {loading && (
        <ActivityIndicator size="large" color="#245C35" />
      )}

      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}

      {!loading && !error && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.orderCard}
              onPress={() => removeOrder(item.id)}
              onLongPress={() => addTwo(item)}
            >
              <Text style={styles.orderName}>
                {item.name || "Unnamed Order"}
              </Text>

              <Text style={styles.quantity}>
                Quantity: {item.qty ?? 0}
              </Text>

              <Text style={styles.action}>
                Tap to remove | Long press to increase quantity
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              No orders found.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F7F9F5",
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#245C35",
    marginBottom: 15,
  },

  search: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DDDDDD",
  },

  timer: {
    marginVertical: 15,
    fontSize: 15,
  },

  orderCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    elevation: 2,
  },

  orderName: {
    fontSize: 17,
    fontWeight: "bold",
  },

  quantity: {
    marginTop: 5,
    color: "#245C35",
  },

  action: {
    fontSize: 12,
    color: "#666666",
    marginTop: 8,
  },

  error: {
    color: "red",
    marginVertical: 15,
  },

  empty: {
    textAlign: "center",
    marginTop: 30,
  },
});