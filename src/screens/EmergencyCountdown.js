import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView, 
  Dimensions, Animated, Easing, Vibration, Platform 
} from 'react-native';
import Colors from '../config/colors';
import CrashDetectionService from '../services/CrashDetectionService';

const { width } = Dimensions.get('window');
const COUNTDOWN_SECONDS = 30;

const EmergencyCountdown = ({ navigation, route }) => {
  const [timeLeft, setTimeLeft] = useState(COUNTDOWN_SECONDS);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { contacts } = route.params || { contacts: [] };

  const progressAnim = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Countdown timer
  useEffect(() => {
    if (isSent) return;

    if (timeLeft === 0) {
      executeEmergencyProtocol();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, isSent]);

  // Progress animation
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: timeLeft / COUNTDOWN_SECONDS,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }, [timeLeft]);

  // Shake effect every 5 seconds
  useEffect(() => {
    if (timeLeft > 0 && timeLeft % 5 === 0 && !isSent) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();

      if (Platform.OS !== 'web') {
        Vibration.vibrate(300);
      }
    }
  }, [timeLeft]);

  const executeEmergencyProtocol = async () => {
    setIsSending(true);
    try {
      await CrashDetectionService.sendEmergencyAlerts(contacts);
      setIsSent(true);
      setIsSending(false);
    } catch (error) {
      setIsSending(false);
      console.error('Failed to send emergency alerts:', error);
    }
  };

  const handleCancel = () => {
    // Stop monitoring and restart for future detection
    CrashDetectionService.stopMonitoring();
    CrashDetectionService.startMonitoring();
    navigation.goBack();
  };

  const handleGoHome = () => {
    CrashDetectionService.stopMonitoring();
    navigation.navigate('MainTabs');
  };

  // Format timer display
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Calculate progress circle
  const circleSize = width * 0.55;
  const strokeWidth = 6;
  const radius = (circleSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  if (isSent) {
    return (
      <SafeAreaView style={styles.containerSent}>
        <View style={styles.sentContent}>
          <View style={styles.sentIconCircle}>
            <Text style={styles.sentIcon}>!</Text>
          </View>
          <Text style={styles.sentTitle}>Pesan Darurat Terkirim</Text>
          <Text style={styles.sentDescription}>
            Lokasi dan pesan darurat Anda telah dikirim ke seluruh kontak darurat. Tetap tenang dan tunggu bantuan datang.
          </Text>
          <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
            <Text style={styles.homeButtonText}>Kembali ke Beranda</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.content, { transform: [{ translateX: shakeAnim }] }]}>
        {/* Warning Header */}
        <View style={styles.warningHeader}>
          <View style={styles.warningBadge}>
            <Text style={styles.warningBadgeText}>PERINGATAN</Text>
          </View>
          <Text style={styles.warningTitle}>Benturan Terdeteksi</Text>
          <Text style={styles.warningSubtitle}>
            Sistem mendeteksi kemungkinan kecelakaan. Jika Anda dalam keadaan aman, segera tekan tombol di bawah.
          </Text>
        </View>

        {/* Timer Circle */}
        <View style={styles.timerArea}>
          <View style={[styles.timerCircle, { width: circleSize, height: circleSize, borderRadius: circleSize / 2 }]}>
            <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
            <Text style={styles.timerLabel}>detik tersisa</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Animated.View style={[styles.progressBar, {
            width: progressAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%'],
            })
          }]} />
        </View>
        <Text style={styles.progressText}>
          {isSending ? 'Mengirim pesan darurat...' : `Pesan darurat akan otomatis terkirim dalam ${timeLeft} detik`}
        </Text>

        {/* Cancel Button */}
        <View style={styles.cancelArea}>
          <TouchableOpacity 
            style={styles.cancelButton} 
            onPress={handleCancel}
            activeOpacity={0.85}
          >
            <Text style={styles.cancelButtonText}>SAYA AMAN</Text>
          </TouchableOpacity>
          <Text style={styles.cancelHint}>Tekan untuk membatalkan pesan darurat</Text>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  containerSent: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  warningHeader: {
    alignItems: 'center',
    paddingTop: 30,
    marginBottom: 20,
  },
  warningBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  warningBadgeText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
  warningTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 10,
    textAlign: 'center',
  },
  warningSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  timerArea: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
  },
  timerCircle: {
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: Colors.primary,
  },
  timerText: {
    fontSize: 56,
    fontWeight: '900',
    color: Colors.primary,
  },
  timerLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  progressContainer: {
    height: 6,
    backgroundColor: Colors.surface,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
  },
  cancelArea: {
    marginTop: 'auto',
    paddingBottom: 40,
  },
  cancelButton: {
    backgroundColor: Colors.success,
    paddingVertical: 20,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cancelButtonText: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.textWhite,
    letterSpacing: 2,
  },
  cancelHint: {
    textAlign: 'center',
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 12,
  },
  // Sent state
  sentContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  sentIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  sentIcon: {
    fontSize: 40,
    fontWeight: '900',
    color: Colors.primary,
  },
  sentTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 12,
    textAlign: 'center',
  },
  sentDescription: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  homeButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  homeButtonText: {
    color: Colors.textWhite,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default EmergencyCountdown;
