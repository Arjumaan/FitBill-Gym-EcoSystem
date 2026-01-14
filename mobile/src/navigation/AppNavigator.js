import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthContext } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

import {
    LoginScreen,
    RegisterScreen,
    MemberDashboard,
    MemberQRCode,
    AdminDashboard,
    ScannerScreen
} from '../screens';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

import { COLORS } from '../utils/theme';

const screenOptions = ({ route }) => ({
    tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'My QR') iconName = focused ? 'qr-code' : 'qr-code-outline';
        else if (route.name === 'Scan') iconName = focused ? 'scan' : 'scan-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: COLORS.primary,
    tabBarInactiveTintColor: 'gray',
    tabBarStyle: {
        backgroundColor: COLORS.secondary,
        borderTopColor: '#333',
    },
    headerStyle: {
        backgroundColor: COLORS.background,
    },
    headerTintColor: COLORS.text,
});

const MemberTabs = () => (
    <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="Dashboard" component={MemberDashboard} options={{ headerShown: false }} />
        <Tab.Screen name="My QR" component={MemberQRCode} options={{ headerShown: false }} />
    </Tab.Navigator>
);

const AdminTabs = () => (
    <Tab.Navigator screenOptions={({ route }) => ({
        ...screenOptions({ route }),
        tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Dashboard') iconName = focused ? 'stats-chart' : 'stats-chart-outline';
            else if (route.name === 'Scan') iconName = focused ? 'scan' : 'scan-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
        }
    })}>
        <Tab.Screen name="Dashboard" component={AdminDashboard} options={{ headerShown: false }} />
        <Tab.Screen name="Scan" component={ScannerScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
);

const AppNavigator = () => {
    const { userToken, userInfo } = useContext(AuthContext);

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {userToken == null ? (
                    // Auth Stack
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                ) : userInfo?.role === 'member' ? (
                    // Member Stack
                    <Stack.Screen name="MemberHome" component={MemberTabs} />
                ) : (
                    // Admin/Staff Stack
                    <Stack.Screen name="AdminHome" component={AdminTabs} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
