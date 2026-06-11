import React from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, ScrollView, 
  TouchableOpacity 
} from 'react-native';
import Colors from '../config/colors';
import { mockIncidents, mockAdminStats } from '../config/database';

const AdminDashboard = ({ navigation }) => {

  const getStatusLabel = (status) => {
    switch (status) {
      case 'alerted': return { text: 'Terkirim', color: Colors.primary };
      case 'cancelled': return { text: 'Dibatalkan', color: Colors.warning };
      case 'resolved': return { text: 'Selesai', color: Colors.success };
      default: return { text: 'Terdeteksi', color: Colors.info };
    }
  };

  const getTimeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes} menit lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam lalu`;
    return `${Math.floor(hours / 24)} hari lalu`;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Admin Panel</Text>
          <Text style={styles.headerSubtitle}>Pemantauan Sistem AeroCrash</Text>
        </View>
        <TouchableOpacity 
          style={styles.logoutBtn}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{mockAdminStats.totalUsers.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Total Pengguna</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{mockAdminStats.activeRiders}</Text>
            <Text style={styles.statLabel}>Pengendara Aktif</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: Colors.primary }]}>{mockAdminStats.incidentsToday}</Text>
            <Text style={styles.statLabel}>Insiden Hari Ini</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: Colors.success }]}>{mockAdminStats.responseRate}</Text>
            <Text style={styles.statLabel}>Respons Rate</Text>
          </View>
        </View>

        {/* Recent Alerts */}
        <Text style={styles.sectionTitle}>Peringatan Terbaru</Text>

        {mockIncidents.map((item) => {
          const status = getStatusLabel(item.status);
          return (
            <View key={item.id} style={styles.alertCard}>
              <View style={styles.alertHeader}>
                <View style={[styles.alertBadge, { backgroundColor: status.color + '15' }]}>
                  <Text style={[styles.alertBadgeText, { color: status.color }]}>{status.text}</Text>
                </View>
                <Text style={styles.alertTime}>{getTimeAgo(item.detectedAt)}</Text>
              </View>
              <Text style={styles.alertName}>{item.userName}</Text>
              <Text style={styles.alertLocation}>{item.address}</Text>
              <View style={styles.alertMetrics}>
                <Text style={styles.alertMetric}>G-Force: {item.gForce}G</Text>
                <Text style={styles.alertMetricDivider}>|</Text>
                <Text style={styles.alertMetric}>Tilt: {item.tiltAngle}°</Text>
              </View>
              {item.status === 'alerted' && (
                <TouchableOpacity style={styles.resolveButton}>
                  <Text style={styles.resolveText}>Tandai Selesai</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  header: {
    backgroundColor: Colors.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  logoutBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  logoutText: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  scrollContent: {
    padding: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  statCard: {
    width: '48%',
    backgroundColor: Colors.background,
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  alertCard: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.divider,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  alertBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  alertBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  alertTime: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  alertName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  alertLocation: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  alertMetrics: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  alertMetric: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  alertMetricDivider: {
    marginHorizontal: 8,
    color: Colors.textMuted,
  },
  resolveButton: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resolveText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
});

export default AdminDashboard;
