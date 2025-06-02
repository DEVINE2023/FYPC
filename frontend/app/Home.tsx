import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./types";
import axios from "axios";

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [bicycles, setBicycles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [imageFallbacks, setImageFallbacks] = useState<{
    [key: string]: boolean;
  }>({});

  useEffect(() => {
    const fetchBicycles = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:3000/bicycle");
        setBicycles(response.data);
      } catch (error) {
        console.error("Failed to fetch bicycles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBicycles();
  }, []);
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Spin And Go!</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <MaterialIcons name="shopping-cart" size={18} color="#4F46E5" />
          <Text
            style={[styles.tabText, { color: "#4F46E5", fontWeight: "bold" }]}
          >
            Bikes
          </Text>

          {/* Shop button */}
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => navigation.navigate("shop")}
          >
            <Text style={styles.shopButtonText}>Shop</Text>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Image
            source={require("../assets/images/ss.png")}
            style={styles.coverImage}
          />

          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>
              Hop in and explore{"\n"}your limits !!
            </Text>
            <Text style={styles.bannerSubtitle}>
              Go beyond the expected today!
            </Text>
          </View>
        </View>

        {/* Bicycles List */}
        <Text style={styles.sectionTitle}>Available Bicycles</Text>
        <View style={styles.bikeGrid}>
          {loading ? (
            <Text>Loading...</Text>
          ) : (
            bicycles.map((bike, index) => (
              <View key={bike._id || index} style={styles.bikeCard}>
                <Image
                  source={
                    imageFallbacks[bike._id]
                      ? require("../assets/images/aa.png") // <-- your default image
                      : { uri: bike.imageURL }
                  }
                  style={styles.bikeImage}
                  onError={() =>
                    setImageFallbacks((prev) => ({ ...prev, [bike._id]: true }))
                  }
                />
                <Text style={styles.bikeName}>{bike.bicyclename}</Text>
                <Text style={styles.bikePrice}>Price: Rs {bike.price}</Text>
                <Text style={styles.bikeType}>Type: {bike.type}</Text>
                <TouchableOpacity
                  style={styles.detailsButton}
                  onPress={() => navigation.navigate("agreement",{ bike })}
                >
                  <Text style={styles.detailsButtonText}>Rent Bike</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E0E7FF",
  },
  container: {
    flexGrow: 1,
    padding: 10,
    paddingBottom: 50,
    backgroundColor: "#E0E7FF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  bikeImage: {
    width: "100%",
    height: 100,
    borderRadius: 10,
    resizeMode: "cover",
    marginBottom: 10,
  },
  coverImage: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    resizeMode: "cover",
    marginBottom: 10,
  },
  tabs: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#4F46E5",
    paddingBottom: 4,
  },
  tabText: {
    marginLeft: 6,
    fontSize: 14,
  },
  shopButton: {
    marginLeft: 12,
    backgroundColor: "#4F46E5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  shopButtonText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  banner: {
    marginTop: 12,
    height: 150,
    borderRadius: 10,
    overflow: "hidden",
    position: "relative",
  },
  bannerOverlay: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    alignItems: "flex-start",
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    marginBottom: 6,
  },
  bannerSubtitle: {
    color: "white",
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 12,
  },
  bikeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  bikeCard: {
    width: "48%",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  bikeName: {
    fontWeight: "bold",
    marginBottom: 4,
    fontSize: 14,
  },
  bikePrice: {
    fontSize: 12,
    marginBottom: 2,
  },
  bikeType: {
    fontSize: 12,
    marginBottom: 6,
  },
  detailsButton: {
    borderColor: "#4F46E5",
    borderWidth: 1,
    paddingVertical: 4,
    borderRadius: 6,
    alignItems: "center",
  },
  detailsButtonText: {
    color: "#4F46E5",
    fontWeight: "600",
    fontSize: 12,
  },
});
