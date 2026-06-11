import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView, 
  Dimensions, Animated, Easing, Platform 
} from 'react-native';
import Colors from '../config/colors';
import CrashDetectionService from '../services/CrashDetectionService';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [locationText, setLocationText] = useState('Menunggu lokasi...');
  const [coordinates, setCoordinates] = useState(null);
  const [pulseAnim] = useState(new Animated.Value(1));
  const [rotateAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    CrashDetectionService.setCrashDetectedCallback(() => {
      navigation.navigate('Emergency', { contacts: [] });
    });

    // Get location on web using browser API
    if (Platform.OS === 'web' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoordinates({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
          setLocationText(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
        },
        () => {
          setLocationText('Lokasi tidak tersedia');
        }
      );
    } else {
      // Mock location for UI preview
      setCoordinates({ latitude: -6.2088, longitude: 106.8456 });
      setLocationText('-6.2088, 106.8456');
    }

    return () => {
      CrashDetectionService.stopMonitoring();
    };
  }, []);

  useEffect(() => {
    if (isMonitoring) {
      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.08,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          })
        ])
      ).start();

      // Rotate animation for the arc indicator
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    } else {
      pulseAnim.setValue(1);
      rotateAnim.setValue(0);
    }
  }, [isMonitoring]);

  const toggleMonitoring = () => {
    if (isMonitoring) {
      CrashDetectionService.stopMonitoring();
    } else {
      CrashDetectionService.startMonitoring();
    }
    setIsMonitoring(!isMonitoring);
  };

  const triggerManualSOS = () => {
    navigation.navigate('Emergency', { contacts: [] });
  };

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Aero<Text style={styles.headerAccent}>Crash</Text></Text>
          <Text style={styles.headerSubtitle}>Sistem Keselamatan Berkendara</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: isMonitoring ? '#E8F5E9' : Colors.surface }]}>
          <View style={[styles.statusDot, { backgroundColor: isMonitoring ? Colors.success : Colors.textMuted }]} />
          <Text style={[styles.statusText, { color: isMonitoring ? Colors.success : Colors.textSecondary }]}>
            {isMonitoring ? 'Aktif' : 'Standby'}
          </Text>
        </View>
      </View>

      {/* Main SOS Area */}
      <View style={styles.sosArea}>
        <Text style={styles.sosLabel}>
          {isMonitoring ? 'Pemantauan Berjalan' : 'Tap untuk Aktivasi'}
        </Text>

        <Animated.View style={[
          styles.outerCircle,
          { 
            transform: [{ scale: pulseAnim }],
            borderColor: isMonitoring ? 'rgba(211, 47, 47, 0.15)' : 'rgba(0,0,0,0.05)',
          }
        ]}>
          <View style={[
            styles.middleCircle,
            { borderColor: isMonitoring ? 'rgba(211, 47, 47, 0.25)' : 'rgba(0,0,0,0.08)' }
          ]}>
            <TouchableOpacity 
              style={[
                styles.sosButton,
                { backgroundColor: isMonitoring ? Colors.primary : Colors.surface }
              ]}
              onPress={toggleMonitoring}
              activeOpacity={0.85}
            >
              <Text style={[styles.sosIcon, { color: isMonitoring ? Colors.textWhite : Colors.primary }]}>
                SOS
              </Text>
              <Text style={[styles.sosSubtext, { color: isMonitoring ? 'rgba(255,255,255,0.8)' : Colors.textSecondary }]}>
                {isMonitoring ? 'Tekan untuk hentikan' : 'Tekan untuk mulai'}
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>

      {/* Location Card */}
      <View style={styles.locationCard}>
        <View style={styles.locationHeader}>
          <Text style={styles.locationTitle}>Lokasi Saat Ini</Text>
          {coordinates && (
            <TouchableOpacity 
              onPress={() => {
                if (coordinates && Platform.OS === 'web') {
                  window.open(`https://www.google.com/maps?q=${coordinates.latitude},${coordinates.longitude}`, '_blank');
                }
              }}
            >
              <Text style={styles.mapLink}>Buka Maps</Text>
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.locationAddress}>{locationText}</Text>
        <Text style={styles.locationAccuracy}>Akurasi : GPS Aktif</Text>
      </View>

      {/* Manual SOS Button */}
      <View style={styles.bottomArea}>
        <TouchableOpacity style={styles.manualSOS} onPress={triggerManualSOS} activeOpacity={0.85}>
          <Text style={styles.manualSOSText}>Kirim SOS Manual</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  headerAccent: {
    color: Colors.primary,
  },
  headerSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sosArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 30,
  },
  outerCircle: {
    width: width * 0.72,
    height: width * 0.72,
    borderRadius: (width * 0.72) / 2,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleCircle: {
    width: width * 0.58,
    height: width * 0.58,
    borderRadius: (width * 0.58) / 2,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosButton: {
    width: width * 0.44,
    height: width * 0.44,
    borderRadius: (width * 0.44) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  sosIcon: {
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: 3,
  },
  sosSubtext: {
    fontSize: 11,
    marginTop: 6,
  },
  locationCard: {
    marginHorizontal: 24,
    backgroundColor: Colors.primaryLight,
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(211, 47, 47, 0.1)',
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  mapLink: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  locationAddress: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  locationAccuracy: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
    marginTop: 6,
  },
  bottomArea: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  manualSOS: {
    backgroundColor: Colors.textPrimary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  manualSOSText: {
    color: Colors.textWhite,
    fontSize: 15,
    fontWeight: '700',
  },
});

export default HomeScreen;
