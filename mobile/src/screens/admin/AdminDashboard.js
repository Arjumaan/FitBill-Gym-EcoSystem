import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, RefreshControl } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import api from '../../services/api';

const screenWidth = Dimensions.get("window").width;

const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
};

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        activeMembers: 0,
        totalRevenue: 0,
        monthlyRevenue: 0,
        dailyAttendance: 0,
        expiringSoon: 0
    });
    const [refreshing, setRefreshing] = useState(false);

    const fetchStats = async () => {
        try {
            const res = await api.get('/analytics/dashboard');
            setStats(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await fetchStats();
        setRefreshing(false);
    }, []);

    useEffect(() => {
        fetchStats();
    }, []);

    const data = {
        labels: ["Active", "Check-ins"],
        datasets: [
            {
                data: [stats.activeMembers || 0, stats.dailyAttendance || 0]
            }
        ]
    };

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
            <Text style={styles.headerTitle}>Admin Dashboard</Text>

            <View style={styles.row}>
                <View style={[styles.card, { backgroundColor: '#3498db' }]}>
                    <Text style={styles.cardLabel}>Active Members</Text>
                    <Text style={styles.cardValue}>{stats.activeMembers}</Text>
                </View>
                <View style={[styles.card, { backgroundColor: '#e67e22' }]}>
                    <Text style={styles.cardLabel}>Daily Access</Text>
                    <Text style={styles.cardValue}>{stats.dailyAttendance}</Text>
                </View>
            </View>

            <View style={styles.row}>
                <View style={[styles.card, { backgroundColor: '#2ecc71' }]}>
                    <Text style={styles.cardLabel}>Monthly Rev</Text>
                    <Text style={styles.cardValue}>${stats.monthlyRevenue}</Text>
                </View>
                <View style={[styles.card, { backgroundColor: '#e74c3c' }]}>
                    <Text style={styles.cardLabel}>Expiring (7d)</Text>
                    <Text style={styles.cardValue}>{stats.expiringSoon}</Text>
                </View>
            </View>

            <View style={styles.chartContainer}>
                <Text style={styles.chartTitle}>Quick Stats Overview</Text>
                <BarChart
                    data={data}
                    width={screenWidth - 40}
                    height={220}
                    yAxisLabel=""
                    chartConfig={chartConfig}
                    verticalLabelRotation={0}
                    fromZero
                />
            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        paddingTop: 60,
        backgroundColor: '#f5f6fa'
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 20
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15
    },
    card: {
        width: '48%',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 3
    },
    cardLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginBottom: 5
    },
    cardValue: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold'
    },
    chartContainer: {
        marginTop: 20,
        padding: 15,
        backgroundColor: '#fff',
        borderRadius: 12,
        alignItems: 'center'
    },
    chartTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#2c3e50'
    }
});

export default AdminDashboard;
