import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./types";
import MapView, { UrlTile, Marker } from 'react-native-maps';

export default function ReturnScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "agreement">>();
  const { bike } = route.params;
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleAccept = () => {
    Toast.show({
      type: "success",
      text1: "Your bike has been rented Successfully!",
    });
  };

  const handleDecline = () => {
    Toast.show({
      type: "error",
      text1: "Agreement declined!",
    });
    navigation.popTo("Home");
  };

  const handleReturn = () => {
    Toast.show({
      type: "success",
      text1: "The bike has been retuned successfully!",
    });
  };

  const handleKhaltiPayment = () => {
    const khaltiPaymentUrl = "https://khalti.com"; // Replace this with your Khalti payment link
    Linking.openURL(khaltiPaymentUrl).catch((err) =>
      console.error("Failed to open Khalti payment page", err)
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Rental Agreement */}
        <Text style={styles.heading}>
          Rental Agreements:
          <Text style={{ fontWeight: "normal", fontSize: 22, fontStyle: "italic" }}>
            {" "} {bike.bicyclename}
          </Text>
        </Text>
        <Text style={styles.description}>
          By accepting, you agree to abide by all the rules and regulations set
          forth for the bicycle rental and the price is. Rs.
          <Text style={{ fontWeight: "bold", fontSize: 32 }}>
            {bike.price}
          </Text>{" "}
          /hour.
        </Text>

        {/* Accept/Decline Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.declineButton}
            onPress={handleDecline}
          >
            <Text style={styles.declineText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
            <Text style={styles.acceptText}>Accept</Text>
          </TouchableOpacity>
        </View>

        {/* Return Process */}
        <Text style={styles.heading}>Return Process</Text>

        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 27.7172, // Kathmandu
              longitude: 85.3240,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
          >
            <UrlTile
              urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              maximumZ={19}
              flipY={false}
            />
            <Marker
              coordinate={{ latitude: 27.7172, longitude: 85.3240 }}
              title="Kathmandu"
              description="Capital of Nepal"
            />
          </MapView>
        </View>

        {/* Confirm Return Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={handleReturn}>
          <Ionicons
            name="calendar-outline"
            size={20}
            color="white"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.confirmText}>Confirm Return</Text>
        </TouchableOpacity>

        {/* Pay with Khalti Button */}
        <TouchableOpacity style={styles.khaltiButton} onPress={handleKhaltiPayment}>
          <Text style={styles.khaltiText}>Pay with Khalti</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  mapContainer: {
    height: 200,
    marginBottom: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: "#333",
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },
  declineButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 10,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
  acceptButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#4F46E5",
    borderRadius: 8,
  },
  declineText: {
    color: "#333",
    fontWeight: "500",
  },
  acceptText: {
    color: "white",
    fontWeight: "500",
  },
  confirmButton: {
    flexDirection: "row",
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 10,
  },
  confirmText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  khaltiButton: {
    backgroundColor: "#5C2D91", // Khalti purple
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 10,
  },
  khaltiText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
