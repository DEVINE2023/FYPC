import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import ReturnScreen from './agreement';
import HomeScreen from './Home';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="agreement" component={ReturnScreen} />
        </Stack.Navigator>
    );
};

export default AppNavigator;
