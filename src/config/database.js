/**
 * AeroCrash Database Schema
 * 
 * Designed for Firebase Firestore.
 * This file documents the database structure and provides
 * mock data for local testing/UI preview.
 */

// ============================================
// FIRESTORE COLLECTIONS SCHEMA
// ============================================

/*
  Collection: users
  Document ID: Firebase Auth UID
  {
    uid: string,
    fullName: string,
    email: string,
    phone: string,
    role: 'user' | 'admin',
    bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-',
    medicalNotes: string,
    vehiclePlate: string,
    vehicleModel: string,
    profilePhoto: string (URL),
    createdAt: Timestamp,
    updatedAt: Timestamp,
  }

  Sub-collection: users/{uid}/emergencyContacts
  {
    name: string,
    phone: string,
    relationship: string,
    priority: number (1 = primary),
  }

  Collection: incidents
  {
    userId: string (ref to users),
    gForce: number,
    tiltAngle: number,
    latitude: number,
    longitude: number,
    address: string,
    status: 'detected' | 'cancelled' | 'alerted' | 'resolved',
    cancelledByUser: boolean,
    alertsSentTo: [{ name: string, phone: string }],
    detectedAt: Timestamp,
    resolvedAt: Timestamp | null,
  }
*/

// ============================================
// MOCK DATA FOR UI TESTING
// ============================================

export const mockUser = {
  uid: 'mock-user-001',
  fullName: 'Ahmad Dwi Pratama',
  email: 'ahmad@email.com',
  phone: '+6281234567890',
  role: 'user',
  bloodType: 'O+',
  medicalNotes: 'Tidak ada alergi obat',
  vehiclePlate: 'B 1234 XYZ',
  vehicleModel: 'Honda Vario 160',
};

export const mockEmergencyContacts = [
  { id: '1', name: 'Siti Rahma', phone: '+6281987654321', relationship: 'Istri', priority: 1 },
  { id: '2', name: 'Budi Santoso', phone: '+6282123456789', relationship: 'Saudara', priority: 2 },
  { id: '3', name: 'RS Darurat 119', phone: '119', relationship: 'Rumah Sakit', priority: 3 },
];

export const mockIncidents = [
  {
    id: 'inc-001',
    userId: 'mock-user-001',
    userName: 'Budi Santoso',
    gForce: 4.2,
    tiltAngle: 85,
    latitude: -6.2088,
    longitude: 106.8456,
    address: 'Jl. Sudirman Kav 45, Jakarta Selatan',
    status: 'alerted',
    cancelledByUser: false,
    detectedAt: new Date(Date.now() - 120000), // 2 min ago
  },
  {
    id: 'inc-002',
    userId: 'mock-user-002',
    userName: 'Rina Wati',
    gForce: 3.5,
    tiltAngle: 72,
    latitude: -6.1751,
    longitude: 106.865,
    address: 'Jl. Thamrin No 10, Jakarta Pusat',
    status: 'cancelled',
    cancelledByUser: true,
    detectedAt: new Date(Date.now() - 3600000), // 1 hour ago
  },
  {
    id: 'inc-003',
    userId: 'mock-user-003',
    userName: 'Deni Kurniawan',
    gForce: 5.1,
    tiltAngle: 90,
    latitude: -6.9175,
    longitude: 107.6191,
    address: 'Jl. Asia Afrika No 65, Bandung',
    status: 'resolved',
    cancelledByUser: false,
    detectedAt: new Date(Date.now() - 86400000), // 1 day ago
  },
];

export const mockAdminStats = {
  totalUsers: 1284,
  activeRiders: 347,
  incidentsToday: 5,
  falseAlarms: 2,
  responseRate: '98.5%',
};
