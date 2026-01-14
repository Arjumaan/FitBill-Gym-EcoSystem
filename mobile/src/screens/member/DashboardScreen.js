import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, RefreshControl, ScrollView, Image } from 'react-native';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../utils/theme';

const DashboardScreen = () => {
    const { userInfo, logout } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [refreshing, setRefreshing] = useState(false);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/auth/me');
            setProfile(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await fetchProfile();
        setRefreshing(false);
    }, []);

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
        >
            {/* Central Brand Banner */}
            <View style={styles.bannerContainer}>
                <Image source={require('../../../assets/banner.png')} style={styles.bannerImage} resizeMode="contain" />
            </View>

            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Image source={require('../../../assets/logo.png')} style={styles.headerLogo} resizeMode="contain" />
                    <View>
                        <Text style={styles.greeting}>Welcome back,</Text>
                        <Text style={styles.name}>{userInfo?.name || 'Member'}</Text>
                    </View>
                </View>
                <Ionicons name="log-out-outline" size={28} color={COLORS.danger} onPress={logout} />
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>MEMBERSHIP STATUS</Text>
                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>ACTIVE</Text>
                </View>
                <Text style={styles.planName}>Gold Plan (Monthly)</Text>
                <Text style={styles.expiryDate}>Expires: Dec 31, 2024</Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Text style={styles.statNumber}>12</Text>
                    <Text style={styles.statLabel}>Check-ins</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statNumber}>4</Text>
                    <Text style={styles.statLabel}>Day Streak</Text>
                </View>
            </View>

            <View style={styles.infoSection}>
                <Text style={styles.infoTitle}>Gym Announcements</Text>
                <View style={styles.bulletPoint}>
                    <Ionicons name="information-circle" size={20} color={COLORS.primary} />
                    <Text style={styles.infoText}>Holiday hours: 8am - 4pm on Dec 25th</Text>
                </View>
                <View style={styles.bulletPoint}>
                    <Ionicons name="information-circle" size={20} color={COLORS.primary} />
                    <Text style={styles.infoText}>New Treadmills arriving next week!</Text>
                </View>
            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: COLORS.background,
        padding: 20,
        paddingTop: 60
    },
    bannerContainer: {
        alignItems: 'center',
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
        paddingBottom: 15,
    },
    bannerImage: {
        width: 200,
        height: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerLogo: {
        width: 50,
        height: 50,
        marginRight: 15,
    },
    greeting: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    card: {
        backgroundColor: COLORS.secondary,
        borderRadius: 16,
        padding: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333',
    },
    cardTitle: {
        color: COLORS.textSecondary,
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 12,
        letterSpacing: 1.5
    },
    statusBadge: {
        backgroundColor: COLORS.primary,
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginBottom: 12,
    },
    statusText: {
        color: COLORS.background, // Black text on green
        fontWeight: 'bold',
        fontSize: 12,
        textTransform: 'uppercase'
    },
    planName: {
        color: COLORS.text,
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    expiryDate: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    statBox: {
        backgroundColor: COLORS.secondary,
        width: '48%',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    statNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    statLabel: {
        color: COLORS.textSecondary,
        fontSize: 14,
        marginTop: 5
    },
    infoSection: {
        backgroundColor: COLORS.secondary,
        padding: 24,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#333',
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: COLORS.text
    },
    bulletPoint: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12
    },
    infoText: {
        marginLeft: 10,
        color: COLORS.text,
        fontSize: 15
    }
});

export default DashboardScreen;
