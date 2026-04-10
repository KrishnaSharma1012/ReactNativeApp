import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import QRCode from 'react-native-qrcode-svg';
import { useHealth } from '../context/HealthContext';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../constants/theme';

export default function EmergencyScreen() {
  const {
    patient, allergies, medications,
    conditions, alerts, activateEmergency,
  } = useHealth();

  const [verified, setVerified] = useState(false);

  const criticalAlerts     = alerts.filter((a) => a.type === 'critical');
  const criticalAllergies  = allergies.filter((a) => a.severity === 'critical');

  const qrData = JSON.stringify({
    app: 'Health360',
    patientId: patient.id,
    name: patient.name,
    bloodGroup: patient.bloodGroup,
    criticalAllergies: criticalAllergies.map((a) => a.name),
    emergencyContact: patient.emergencyContact.phone,
  });

  const handleBiometric = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Verify identity for Emergency Access — Health360',
        fallbackLabel: 'Use PIN',
      });
      if (result.success) {
        setVerified(true);
        activateEmergency();
      }
    } catch (e) {
      Alert.alert(
        'Health360 — Demo Mode',
        'Biometric not available. Emergency mode activated for demo.',
      );
      setVerified(true);
      activateEmergency();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: SPACING.md, paddingBottom: 40 }}>

        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="warning" size={28} color={COLORS.emergency} />
          <Text style={styles.title}>Emergency Access</Text>
        </View>
        <Text style={styles.brandTag}>Health360 • Emergency Mode</Text>
        <Text style={styles.subtitle}>
          Designed for real emergencies — instant access without login
        </Text>

        {/* Critical Alerts */}
        <View style={styles.criticalBox}>
          <Text style={styles.criticalTitle}>🚨 CRITICAL — DO NOT IGNORE</Text>
          {criticalAllergies.map((a) => (
            <Text key={a.id} style={styles.criticalItem}>
              ⚠ ALLERGY: {a.name} → Risk of {a.reaction}
            </Text>
          ))}
          {criticalAlerts.length === 0 && criticalAllergies.length === 0 && (
            <Text style={styles.criticalItem}>No critical alerts on record.</Text>
          )}
        </View>

        {/* Patient Card */}
        <View style={styles.patientCard}>
          <View style={styles.patientRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{patient.avatar}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientMeta}>
                Age: {patient.age} • Blood: {patient.bloodGroup}
              </Text>
              <Text style={styles.patientMeta}>DOB: {patient.dob}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.contactRow}>
            <Ionicons name="call" size={16} color={COLORS.success} />
            <Text style={styles.contactLabel}>Emergency Contact: </Text>
            <Text style={styles.contactName}>
              {patient.emergencyContact.name} ({patient.emergencyContact.phone})
            </Text>
          </View>
        </View>

        {/* QR Code */}
        <View style={styles.qrCard}>
          <Text style={styles.qrTitle}>📱 Scan QR for Patient Data</Text>
          <View style={styles.qrBox}>
            <QRCode
              value={qrData}
              size={180}
              color={COLORS.primary}
              backgroundColor={COLORS.textPrimary}
            />
          </View>
          <Text style={styles.qrHint}>
            Doctor can scan to get full Health360 emergency profile instantly
          </Text>
        </View>

        {/* Biometric / Verified */}
        {!verified ? (
          <TouchableOpacity style={styles.biometricBtn} onPress={handleBiometric}>
            <Ionicons name="finger-print" size={28} color="#fff" />
            <Text style={styles.biometricText}>Unlock Full Records with Biometric</Text>
          </TouchableOpacity>
        ) : (
          <>
            <View style={styles.verifiedBanner}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={styles.verifiedText}>
                Identity Verified — Full Access Granted
              </Text>
            </View>

            {/* Medications */}
            <Text style={styles.sectionTitle}>Current Medications</Text>
            {medications.map((m) => (
              <View key={m.id} style={styles.infoCard}>
                <Ionicons name="medical" size={18} color={COLORS.accent} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.infoName}>
                    {m.name} {m.dose}
                  </Text>
                  <Text style={styles.infoSub}>
                    {m.frequency} — {m.for}
                  </Text>
                </View>
              </View>
            ))}

            {/* All Conditions */}
            <Text style={styles.sectionTitle}>All Conditions</Text>
            {conditions.map((c) => (
              <View key={c.id} style={styles.infoCard}>
                <Text style={{ fontSize: 20 }}>{c.icon}</Text>
                <Text style={styles.infoName}>
                  {c.name} (since {c.since})
                </Text>
              </View>
            ))}
          </>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },

  // ── Header ──────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  title: { color: COLORS.emergency, fontSize: 22, fontWeight: '800' },
  brandTag: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: SPACING.md,
  },

  // ── Critical Box ─────────────────────────────────────────
  criticalBox: {
    backgroundColor: COLORS.emergency + '18',
    borderWidth: 1.5,
    borderColor: COLORS.emergency,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.emergency,
  },
  criticalTitle: {
    color: COLORS.emergency,
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 8,
  },
  criticalItem: {
    color: COLORS.textPrimary,
    fontSize: 13,
    marginBottom: 4,
    fontWeight: '600',
  },

  // ── Patient Card ─────────────────────────────────────────
  patientCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: SPACING.md,
  },
  patientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.emergency + '30',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.emergency,
  },
  avatarText: { color: COLORS.emergency, fontSize: 18, fontWeight: '700' },
  patientName: { color: COLORS.textPrimary, fontWeight: '700', fontSize: 18 },
  patientMeta: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  divider: {
    height: 1,
    backgroundColor: COLORS.cardBorder,
    marginBottom: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  contactLabel: { color: COLORS.textSecondary, fontSize: 12 },
  contactName: { color: COLORS.success, fontSize: 12, fontWeight: '600' },

  // ── QR Card ──────────────────────────────────────────────
  qrCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: SPACING.md,
  },
  qrTitle: {
    color: COLORS.textPrimary,
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 14,
  },
  qrBox: {
    backgroundColor: COLORS.textPrimary,
    padding: 12,
    borderRadius: RADIUS.md,
    marginBottom: 10,
  },
  qrHint: {
    color: COLORS.textSecondary,
    fontSize: 11,
    textAlign: 'center',
  },

  // ── Biometric ────────────────────────────────────────────
  biometricBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: COLORS.emergency,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.emergency,
  },
  biometricText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  // ── Verified ─────────────────────────────────────────────
  verifiedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.success + '15',
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.success + '40',
  },
  verifiedText: { color: COLORS.success, fontWeight: '700', fontSize: 13 },

  // ── Info Cards ───────────────────────────────────────────
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 4,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  infoName: { color: COLORS.textPrimary, fontWeight: '600', fontSize: 13 },
  infoSub: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
});