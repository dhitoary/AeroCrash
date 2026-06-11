import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import CrashDetectionService from '../services/CrashDetectionService';

const EmergencyCountdown = ({ navigation, route }) => {
  const [timeLeft, setTimeLeft] = useState(30);
  const { contacts } = route.params || { contacts: [] };

  useEffect(() => {
    if (timeLeft === 0) {
      executeEmergencyProtocol();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft]);

  const executeEmergencyProtocol = async () => {
    try {
      await CrashDetectionService.sendEmergencyAlerts(contacts);
      Alert.alert(
        "Pesan Terkirim",
        "Pesan darurat dan lokasi Anda telah dikirim ke kontak darurat.",
        [{ text: "OK", onPress: () => navigation.navigate('Home') }]
      );
    } catch (error) {
      Alert.alert("Kesalahan", "Gagal mengirim pesan darurat.");
    }
  };

  const handleCancel = () => {
    CrashDetectionService.stopMonitoring();
    CrashDetectionService.startMonitoring(); // Restart monitoring
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.warningTitle}>PERINGATAN KECELAKAAN!</Text>
      <Text style={styles.warningSubtitle}>
        Kami mendeteksi benturan keras.
      </Text>
      
      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{timeLeft}</Text>
      </View>

      <Text style={styles.instructionText}>
        Pesan darurat akan dikirim dalam {timeLeft} detik.
      </Text>

      <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
        <Text style={styles.cancelButtonText}>SAYA AMAN</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  warningTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  warningSubtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 40,
    textAlign: 'center',
  },
  timerContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  timerText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#D32F2F',
  },
  instructionText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 40,
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  cancelButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default EmergencyCountdown;
