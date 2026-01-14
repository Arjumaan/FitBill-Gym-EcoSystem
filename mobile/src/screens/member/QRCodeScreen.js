import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { COLORS } from '../../utils/theme';

const { width } = Dimensions.get('window');
const qrSize = Math.min(width * 0.7, 300); // Cap size at 300px

const QRCodeScreen = () => {
    const { userInfo } = useContext(AuthContext);
    const [qrData, setQrData] = useState('Loading...');

    useEffect(() => {
        // Fetch the user's QR code data from their profile
        const fetchQR = async () => {
            try {
                const res = await api.get('/auth/me');
                if (res.data.profile && res.data.profile.qrCodeData) {
                    setQrData(res.data.profile.qrCodeData);
                }
            } catch (error) {
                console.log('Error fetching QR:', error);
            }
        };
        fetchQR();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Gate Pass</Text>
            <Text style={styles.instruction}>Scan this code at the turnstile</Text>

            <View style={styles.qrContainer}>
                <QRCode
                    value={qrData}
                    size={qrSize}
                    color="black"
                    backgroundColor="white"
                />
            </View>

            <Text style={styles.footer}>Member ID: {userInfo?.role === 'member' ? userInfo._id.substring(0, 8).toUpperCase() : 'STAFF'}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    title: {
        color: COLORS.primary,
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 2
    },
    instruction: {
        color: COLORS.textSecondary,
        fontSize: 16,
        marginBottom: 40,
    },
    qrContainer: {
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        elevation: 10,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
    },
    footer: {
        marginTop: 40,
        color: COLORS.textSecondary,
        fontSize: 14,
    }
});

export default QRCodeScreen;
