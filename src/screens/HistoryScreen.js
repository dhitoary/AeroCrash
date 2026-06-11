import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, FlatList } from 'react-native';
import Colors from '../config/colors';
import { mockIncidents } from '../config/database';

const HistoryScreen = () => {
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
    if (minutes < 60) return `${minutes} menit yang lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam yang lalu`;
    const days = Math.floor(hours / 24);
    return `${days} hari yang lalu`;
  };

  const renderItem = ({ item }) => {
    const status = getStatusLabel(item.status);
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: status.color + '15' }]}>
            <Text style={[styles.statusText, { color: status.color }]}>{status.text}</Text>
          </View>
          <Text style={styles.timeText}>{getTimeAgo(item.detectedAt)}</Text>
        </View>

        <View style={styles.cardBody}>
          <Text style={styles.addressText}>{item.address || 'Lokasi tidak diketahui'}</Text>
          <View style={styles.metricRow}>
            <View style={styles.metric}>
              <Text style={styles.metricValue}>{item.gForce}G</Text>
              <Text style={styles.metricLabel}>Gaya G</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metric}>
              <Text style={styles.metricValue}>{item.tiltAngle}°</Text>
              <Text style={styles.metricLabel}>Kemiringan</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metric}>
              <Text style={[styles.metricValue, { color: item.cancelledByUser ? Colors.success : Colors.primary }]}>
                {item.cancelledByUser ? 'Ya' : 'Tidak'}
              </Text>
              <Text style={styles.metricLabel}>Dibatalkan</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Riwayat</Text>
        <Text style={styles.headerSubtitle}>Log insiden dan deteksi sebelumnya</Text>
      </View>

      <FlatList
        data={mockIncidents}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Belum Ada Riwayat</Text>
            <Text style={styles.emptyDescription}>Insiden yang terdeteksi akan muncul di sini</Text>
          </View>
        }
      />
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
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  list: {
    padding: 24,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  timeText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  cardBody: {
    padding: 16,
  },
  addressText: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginBottom: 14,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metric: {
    flex: 1,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  metricLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  metricDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.divider,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});

export default HistoryScreen;
