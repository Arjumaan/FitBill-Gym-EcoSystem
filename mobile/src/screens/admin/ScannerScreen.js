import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import { Camera } from 'expo-camera';
import api from '../../services/api';

const ScannerScreen = ({ navigation }) => {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);

    useEffect(() => {
        const getBarCodeScannerPermissions = async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        };

        getBarCodeScannerPermissions();
    }, []);

    const handleBarCodeScanned = async ({ type, data }) => {
        setScanned(true);
        // Simple logic to debounce basic duplicate scans in short timeframe

        try {
            const response = await api.post('/attendance/checkin', {
                qrCodeData: data,
                location: 'Main Gym',
                deviceInfo: 'Staff Mobile'
            });

            Alert.alert(
                "Access Granted",
                `Welcome ${response.data.member.qrCodeData} \nPlan: Active`,
                [{ text: "OK", onPress: () => setScanned(false) }]
            );
        } catch (error) {
            Alert.alert(
                "Access Denied",
                error.response?.data?.message || "Invalid QR Code",
                [{ text: "OK", onPress: () => setScanned(false) }]
            );
        }
    };

    if (hasPermission === null) {
        return <View style={styles.container}><Text>Requesting for camera permission</Text></View>;
    }
    if (hasPermission === false) {
        return <View style={styles.container}><Text>No access to camera</Text></View>;
    }

    return (
        <View style={styles.container}>
            <Camera
                onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
                style={StyleSheet.absoluteFillObject}
            />

            {scanned && <Button title={'Tap to Scan Again'} onPress={() => setScanned(false)} />}

            <View style={styles.overlay}>
                <Text style={styles.overlayText}>Align QR Code within frame</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
    },
    overlay: {
        position: 'absolute',
        bottom: 50,
        alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: 10,
        borderRadius: 5
    },
    overlayText: {
        color: '#fff',
        fontSize: 16
    }
});

export default ScannerScreen;
