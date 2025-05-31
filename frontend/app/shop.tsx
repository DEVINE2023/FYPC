import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const accessories = [
    {
        name: 'Helmet',
        icon: 'helmet',
        items: [
            { name: 'Road Helmet', price: 1500 },
            { name: 'Mountain Helmet', price: 2000 },
            { name: 'Full-face Helmet', price: 2500 },
            { name: 'Kids Helmet', price: 1200 },
        ],
    },
    {
        name: 'Lock',
        icon: 'lock',
        items: [
            { name: 'Chain Lock', price: 700 },
            { name: 'U-Lock', price: 1000 },
            { name: 'Folding Lock', price: 1300 },
            { name: 'Cable Lock', price: 500 },
        ],
    },
    {
        name: 'Water Bottle Holder',
        icon: 'bottle-soda',
        items: [
            { name: 'Plastic Holder', price: 300 },
            { name: 'Aluminum Holder', price: 500 },
            { name: 'Carbon Fiber Holder', price: 900 },
            { name: 'Adjustable Holder', price: 600 },
        ],
    },
    {
        name: 'Repair Kit',
        icon: 'toolbox-outline',
        items: [
            { name: 'Multi-tool Set', price: 800 },
            { name: 'Patch Kit', price: 200 },
            { name: 'Mini Pump', price: 650 },
            { name: 'Tire Levers', price: 150 },
        ],
    },
];

const screenWidth = Dimensions.get('window').width;
const itemCardWidth = (screenWidth - 48) / 2;

export default function ShopScreen() {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <Text style={styles.title}>🚲 Bicycle Accessories</Text>

            {/* Divider under title */}
            <View style={styles.divider} />

            {accessories.map((category, index) => (
                <View key={index}>
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <MaterialCommunityIcons name={category.icon} size={28} color="black" />
                            <Text style={styles.sectionTitle}>{category.name}</Text>
                        </View>

                        <View style={styles.grid}>
                            {category.items.map((item, subIndex) => (
                                <View key={subIndex} style={[styles.itemCard, { width: itemCardWidth }]}>
                                    <View style={styles.imagePlaceholder} />
                                    <Text style={styles.itemName}>{item.name}</Text>
                                    <Text style={styles.itemDetail}>Price: Rs {item.price}</Text>

                                    <TouchableOpacity style={styles.buyButton}>
                                        <Text style={styles.buyButtonText}>Buy Now</Text>
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Divider after section */}
                    <View style={styles.divider} />
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E0F2FE',
    },
    contentContainer: {
        padding: 16,
        paddingBottom: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        marginBottom: 12,
    },
    divider: {
        height: 3,
        backgroundColor: '#4F46E5',
        borderRadius: 2,
        marginVertical: 12,
        marginHorizontal: 32,
    },
    section: {
        marginBottom: 12,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 8,
        color: 'black',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    itemCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        alignItems: 'center',
        shadowColor: 'black',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
    },
    imagePlaceholder: {
        width: 80,
        height: 80,
        backgroundColor: '#CBD5E1',
        borderRadius: 10,
        marginBottom: 8,
    },
    itemName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        marginBottom: 4,
    },
    itemDetail: {
        fontSize: 12,
        color: '#6B7280',
        textAlign: 'center',
    },
    buyButton: {
        marginTop: 8,
        backgroundColor: '#4F46E5',
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    buyButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
});
