import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../app';  // adjust path if needed

export default function CartScreen() {
    const route = useRoute<RouteProp<RootStackParamList, 'Cart'>>();
    const { product } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🛒 Cart</Text>
            <Text style={styles.detail}>Product Name: {product.name}</Text>
            <Text style={styles.detail}>Price: Rs {product.price}</Text>
            {/* You can add quantity selector, total price, checkout button here */}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    detail: {
        fontSize: 16,
        marginBottom: 10,
    },
});
