import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Image } from 'react-native';
import { AuthContext } from '../../context/AuthContext';

import { COLORS } from '../../utils/theme';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, isLoading } = useContext(AuthContext);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        try {
            await login(email, password);
        } catch (e) {
            Alert.alert('Login Failed', 'Invalid email or password');
        }
    };

    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />
            <Text style={styles.subtitle}>Gym Ecosystem</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor={COLORS.textSecondary}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor={COLORS.textSecondary}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={handleLogin}
                disabled={isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator color={COLORS.background} />
                ) : (
                    <Text style={styles.buttonText}>Login</Text>
                )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.linkText}>Don't have an account? Register</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        padding: 20,
    },
    title: {
        fontSize: 42,
        fontWeight: '800', // Making it bolder like the logo
        color: '#fff',
        marginBottom: 5,
        letterSpacing: 1
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 20
    },
    subtitle: {
        fontSize: 18,
        color: COLORS.primary, // Volt Green subtitle
        marginBottom: 50,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 2
    },
    inputContainer: {
        width: '100%',
        marginBottom: 20,
    },
    input: {
        backgroundColor: COLORS.secondary,
        padding: 18,
        borderRadius: 12,
        marginBottom: 15,
        fontSize: 16,
        color: COLORS.text,
        borderWidth: 1,
        borderColor: '#333',
    },
    button: {
        backgroundColor: COLORS.primary,
        width: '100%',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    buttonText: {
        color: COLORS.background, // Black text on Green button
        fontSize: 18,
        fontWeight: 'bold',
    },
    linkText: {
        color: COLORS.textSecondary,
        fontSize: 16,
    },
});

export default LoginScreen;
