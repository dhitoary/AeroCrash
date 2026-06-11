import { Accelerometer, Gyroscope } from 'expo-sensors';
import { Platform } from 'react-native';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';

const G_FORCE_THRESHOLD = 3.0; // 3.0G
const TILT_THRESHOLD = 70; // 70 degrees
const TRIGGER_DURATION = 3000; // 3 consecutive seconds (3000ms)

class CrashDetectionService {
  constructor() {
    this.accelerometerSubscription = null;
    this.gyroscopeSubscription = null;
    this.isMonitoring = false;

    this.currentGForce = 0;
    this.currentTilt = 0;

    this.triggerStartTime = null;
    this.isCrashDetected = false;
    
    this.onCrashDetectedCallback = null;
  }

  setCrashDetectedCallback(callback) {
    this.onCrashDetectedCallback = callback;
  }

  startMonitoring() {
    if (this.isMonitoring) return;
    this.isMonitoring = true;

    if (Platform.OS === 'web') {
      console.log('Crash detection sensors are bypassed on the web for UI testing.');
      return;
    }

    // Set update interval to 50ms as per requirements
    Accelerometer.setUpdateInterval(50);
    Gyroscope.setUpdateInterval(50);

    this.accelerometerSubscription = Accelerometer.addListener(data => {
      this.handleAccelerometerData(data);
      this.checkCrashCondition();
    });

    this.gyroscopeSubscription = Gyroscope.addListener(data => {
      this.handleGyroscopeData(data);
    });
  }

  stopMonitoring() {
    this.isMonitoring = false;
    this.triggerStartTime = null;
    this.isCrashDetected = false;

    if (this.accelerometerSubscription) {
      this.accelerometerSubscription.remove();
      this.accelerometerSubscription = null;
    }
    if (this.gyroscopeSubscription) {
      this.gyroscopeSubscription.remove();
      this.gyroscopeSubscription = null;
    }
  }

  handleAccelerometerData({ x, y, z }) {
    // SMV (Signal Magnitude Vector) Calculation
    // G = sqrt(x^2 + y^2 + z^2)
    this.currentGForce = Math.sqrt(x * x + y * y + z * z);
  }

  handleGyroscopeData({ x, y, z }) {
    // Gyroscope data represents angular velocity (rad/s).
    // To represent absolute tilt in a simple approximation for the given logic:
    // We convert rad/s to degrees/s or use accelerometer data for actual device orientation.
    // Based on the constraints: "Gyroscope indicates a tilt > 70 degrees".
    // We will assume processing to degrees.
    const tiltX = Math.abs(x * (180 / Math.PI));
    const tiltY = Math.abs(y * (180 / Math.PI));
    const tiltZ = Math.abs(z * (180 / Math.PI));
    
    this.currentTilt = Math.max(tiltX, tiltY, tiltZ);
  }

  checkCrashCondition() {
    if (this.isCrashDetected) return;

    if (this.currentGForce > G_FORCE_THRESHOLD && this.currentTilt > TILT_THRESHOLD) {
      if (!this.triggerStartTime) {
        this.triggerStartTime = Date.now();
      } else {
        const duration = Date.now() - this.triggerStartTime;
        if (duration >= TRIGGER_DURATION) {
          this.triggerCrashEvent();
        }
      }
    } else {
      // Reset the timer if the condition is not met continuously
      this.triggerStartTime = null;
    }
  }

  triggerCrashEvent() {
    this.isCrashDetected = true;
    if (this.onCrashDetectedCallback) {
      this.onCrashDetectedCallback();
    }
  }

  static async sendEmergencyAlerts(contacts) {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.error('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
      
      const message = `DARURAT! Saya mungkin mengalami kecelakaan. Ini lokasi terakhir saya: ${googleMapsUrl}`;

      const phoneNumbers = contacts.map(c => c.phone);
      if (phoneNumbers.length > 0) {
        const isAvailable = await SMS.isAvailableAsync();
        if (isAvailable) {
          const { result } = await SMS.sendSMSAsync(phoneNumbers, message);
          console.log('SMS status: ', result);
        } else {
          console.error('SMS is not available on this device');
        }
      }
    } catch (error) {
      console.error('Error in sendEmergencyAlerts:', error);
    }
  }
}

export default new CrashDetectionService();
