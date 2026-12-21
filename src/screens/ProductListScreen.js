import React, { useState, useEffect, useRef } from "react";

import {
  View,
  Text,
  FlatList,
  TextInput,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from "react-native";

import NetInfo from "@react-native-community/netinfo";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getProducts,
  searchProducts,
} from "../api/products";

const CACHE_KEY = "lemici_cached_products";

function ProductImage({ image }) {
  const [imageError, setImageError] = useState(false);

  if (!image || imageError) {
    return (
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>🛒</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: image }}
      style={styles.image}
      onError={() => setImageError(true)}
    />
  );
}

export default function ProductListScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [offline, setOffline] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const pageRef = useRef(1);
  const requestId = useRef(0);
  const timer = useRef(null);
  const currentQuery = useRef("");
  const itemsRef = useRef([]);

  // Monitor network connection
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setOffline(
        state.isConnected === false ||
        state.isInternetReachable === false
      );
    });

    return unsubscribe;
  }, []);

  // Save products to local storage
  const updateProducts = async (products) => {
    itemsRef.current = products;
    setItems(products);

    try {
      await AsyncStorage.setItem(
        CACHE_KEY,
        JSON.stringify(products)
      );
    } catch (err) {
      console.log("Cache save error:", err.message);
    }
  };

  // Read cached products
  const loadCachedProducts = async () => {
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);

      if (cached) {
        const parsed = JSON.parse(cached);

        itemsRef.current = parsed;
        setItems(parsed);

        return parsed;
      }
    } catch (err) {
      console.log("Cache read error:", err.message);
    }

    return [];
  };

  // Fetch products
  const loadProducts = async (refresh = false) => {
    const id = ++requestId.current;

    if (offline) {
      const cached = await loadCachedProducts();

      setError(
        cached.length
          ? "Offline: Showing previously loaded products."
          : "No internet connection. Please reconnect and retry."
      );

      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);

      return;
    }

    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    const nextPage = refresh ? 1 : pageRef.current;

    try {
      const response = await getProducts(nextPage);

      if (id !== requestId.current) return;

      const newItems = refresh
        ? response.products
        : [...itemsRef.current, ...response.products];

      await updateProducts(newItems);

      pageRef.current = nextPage + 1;
      setHasMore(response.hasMore);
    } catch (err) {
      if (id === requestId.current) {
        setError(err.message || "Unable to load products.");

        if (itemsRef.current.length === 0) {
          await loadCachedProducts();
        }
      }
    } finally {
      if (id === requestId.current) {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    }
  };

  // Initial product loading
  useEffect(() => {
    const initialize = async () => {
      await loadCachedProducts();
      await loadProducts(true);
    };

    initialize();

    return () => {
      clearTimeout(timer.current);
      requestId.current++;
    };
  }, []);

  // Search with debounce
  const handleSearch = (text) => {
    setQuery(text);
    currentQuery.current = text;

    clearTimeout(timer.current);

    const id = ++requestId.current;

    if (!text.trim()) {
      pageRef.current = 1;
      setHasMore(true);
      loadProducts(true);
      return;
    }

    setLoading(true);
    setError("");

    timer.current = setTimeout(async () => {
      try {
        if (offline) {
          const cached = await loadCachedProducts();

          const results = cached.filter((product) =>
            (product.name || "")
              .toLowerCase()
              .includes(text.trim().toLowerCase())
          );

          if (
            id === requestId.current &&
            currentQuery.current === text
          ) {
            itemsRef.current = results;
            setItems(results);
            setHasMore(false);
          }

          return;
        }

        const results = await searchProducts(text);

        if (
          id === requestId.current &&
          currentQuery.current === text
        ) {
          itemsRef.current = results;
          setItems(results);
          setHasMore(false);
        }
      } catch (err) {
        if (id === requestId.current) {
          setError(err.message || "Search failed. Please retry.");
        }
      } finally {
        if (id === requestId.current) {
          setLoading(false);
        }
      }
    }, 500);
  };

  // Load next page
  const loadMore = () => {
    if (
      loading ||
      loadingMore ||
      !hasMore ||
      query.trim() ||
      offline
    ) {
      return;
    }

    setLoadingMore(true);
    loadProducts();
  };

  // Retry
  const retry = () => {
    if (query.trim()) {
      handleSearch(query);
    } else {
      loadProducts(true);
    }
  };

  // Product card
  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("ProductDetail", {
          product: item,
        })
      }
    >
      <ProductImage image={item.image} />

      <Text style={styles.name} numberOfLines={2}>
        {item.name || "Unnamed Product"}
      </Text>

      <Text style={styles.price}>
        {item.price == null
          ? "Price unavailable"
          : `₹${item.price}`}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Fresh Basket 🛒</Text>

      <TextInput
        style={styles.search}
        placeholder="Search groceries..."
        value={query}
        onChangeText={handleSearch}
      />

      {offline && (
        <Text style={styles.offline}>
          You are offline. Showing available products.
        </Text>
      )}

      {error !== "" && (
        <View style={styles.errorBox}>
          <Text style={styles.error}>{error}</Text>

          <TouchableOpacity onPress={retry}>
            <Text style={styles.retry}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && items.length === 0 ? (
        <ActivityIndicator
          size="large"
          color="#245C35"
          style={styles.loader}
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item, index) =>
            `${item.id}-${index}`
          }
          renderItem={renderProduct}
          numColumns={2}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadProducts(true)}
            />
          }
          ListEmptyComponent={
            <Text style={styles.empty}>
              {loading ? "" : "No products found."}
            </Text>
          }
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator
                size="small"
                color="#245C35"
                style={styles.footer}
              />
            ) : null
          }
        />
      )}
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
    fontSize: 25,
    fontWeight: "bold",
    marginVertical: 15,
    color: "#245C35",
  },

  search: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#DDDDDD",
  },

  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    margin: 6,
    padding: 12,
    borderRadius: 12,
    elevation: 2,
  },

  image: {
    width: "100%",
    height: 110,
    borderRadius: 8,
  },

  placeholder: {
    height: 110,
    backgroundColor: "#E8F0E8",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },

  placeholderText: {
    fontSize: 30,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 10,
  },

  price: {
    color: "#258044",
    fontWeight: "bold",
    marginTop: 5,
  },

  offline: {
    color: "#B45309",
    backgroundColor: "#FEF3C7",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },

  errorBox: {
    padding: 10,
    backgroundColor: "#FEE2E2",
    borderRadius: 6,
    marginBottom: 10,
  },

  error: {
    color: "#B91C1C",
  },

  retry: {
    color: "#1D4ED8",
    marginTop: 8,
    fontWeight: "bold",
  },

  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },

  loader: {
    marginTop: 30,
  },

  footer: {
    marginVertical: 15,
  },
});