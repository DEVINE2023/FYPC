import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

export default function ReturnScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const handleAccept = () => {
        Toast.show({
            type: 'success',
            text1: 'Your bike has been rented Successfully!',
        });
    };

    const handleDecline = () => {
        Toast.show({
            type: 'error',
            text1: 'Agreement declined!',
        });
        navigation.popTo('Home');
    };

    const handleReturn = () => {
        Toast.show({
            type: 'success',
            text1: 'The bike has been retuned successfully!',
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                {/* Rental Agreement */}
                <Text style={styles.heading}>Rental Agreements</Text>
                <Text style={styles.description}>
                    By accepting, you agree to abide by all the rules and regulations set forth for the bicycle rental.
                </Text>

                {/* Accept/Decline Buttons */}
                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.declineButton} onPress={handleDecline}>
                        <Text style={styles.declineText}>Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
                        <Text style={styles.acceptText}>Accept</Text>
                    </TouchableOpacity>
                </View>

                {/* Return Process */}
                <Text style={styles.heading}>Return Process</Text>

                {/* Map Placeholder */}
                <View style={styles.mapPlaceholder}>
                    <Text style={styles.mapText}>[Map will be integrated here]</Text>
                </View>

                {/* Confirm Return Button */}
                <TouchableOpacity style={styles.confirmButton} onPress={handleReturn}>
                    <Ionicons name="calendar-outline" size={20} color="white" style={{ marginRight: 8 }} />
                    <Text style={styles.confirmText}>Confirm Return</Text>
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        padding: 20,
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    description: {
        fontSize: 14,
        color: '#333',
        marginBottom: 20,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 30,
    },
    declineButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginRight: 10,
        backgroundColor: '#eee',
        borderRadius: 8,
    },
    acceptButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: '#4F46E5',
        borderRadius: 8,
    },
    declineText: {
        color: '#333',
        fontWeight: '500',
    },
    acceptText: {
        color: 'white',
        fontWeight: '500',
    },
    mapPlaceholder: {
        height: 150,
        backgroundColor: '#E0E7FF',
        borderRadius: 10,
        marginBottom: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapText: {
        color: '#777',
        fontStyle: 'italic',
    },
    confirmButton: {
        flexDirection: 'row',
        backgroundColor: '#4F46E5',
        paddingVertical: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginBottom: 20,
    },
    confirmText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
