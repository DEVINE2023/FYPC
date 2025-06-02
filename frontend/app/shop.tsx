import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    TouchableOpacity,
    Image,
    Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import axios from 'axios';

const screenWidth = Dimensions.get('window').width;
const itemCardWidth = (screenWidth - 48) / 2;

export default function ShopScreen() {
    const [accessories, setAccessories] = useState<{ [category: string]: any[] }>({});
    const [loading, setLoading] = useState(true);
    const [imageFallbacks, setImageFallbacks] = useState<{ [id: string]: boolean }>({});

    useEffect(() => {
        const fetchAccessories = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:3000/accessory');
                // Group by category
                const grouped: { [category: string]: any[] } = {};
                response.data.forEach((item: any) => {
                    if (!grouped[item.category]) grouped[item.category] = [];
                    grouped[item.category].push(item);
                });
                setAccessories(grouped);
            } catch (e) {
                console.error('Failed to fetch accessories', e);
            } finally {
                setLoading(false);
            }
        };
        fetchAccessories();
    }, []);

    const categoryIcons: { [key: string]: string } = {
        Helmet: 'helmet',
        Lock: 'lock',
        'Repair Kit': 'toolbox-outline',
        'Water Bottle Holder': 'bottle-soda',
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <Text style={styles.title}>🚲 Bicycle Accessories</Text>
            <View style={styles.divider} />

            {loading ? (
                <Text style={{ textAlign: 'center', marginTop: 20 }}>Loading...</Text>
            ) : (
                Object.entries(accessories).map(([category, items]) => (
                    <View key={category}>
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <MaterialCommunityIcons
                                    name={categoryIcons[category] || 'cube-outline'}
                                    size={28}
                                    color="black"
                                />
                                <Text style={styles.sectionTitle}>{category}</Text>
                            </View>
                            <View style={styles.grid}>
                                {items.map((item) => (
                                    <View
                                        key={item._id}
                                        style={[styles.itemCard, { width: itemCardWidth }]}
                                    >
                                        <Image
                                            source={
                                                imageFallbacks[item._id]
                                                    ? require('../assets/images/aa.png')
                                                    : { uri: item.imageURL }
                                            }
                                            style={styles.imagePlaceholder}
                                            onError={() =>
                                                setImageFallbacks((prev) => ({
                                                    ...prev,
                                                    [item._id]: true,
                                                }))
                                            }
                                        />
                                        <Text style={styles.itemName}>{item.name}</Text>
                                        <Text style={styles.itemDetail}>Price: Rs {item.price}</Text>
                                        <TouchableOpacity
                                            style={styles.buyButton}
                                            onPress={() => {
                                                Alert.alert(
                                                    'Added to Cart',
                                                    `${item.name} has been added to the cart.`,
                                                    [{ text: 'OK' }],
                                                    { cancelable: true }
                                                );
                                            }}
                                        >
                                            <Text style={styles.buyButtonText}>Buy Now</Text>
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        </View>
                        <View style={styles.divider} />
                    </View>
                ))
            )}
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
