import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useHealth } from '../context/HealthContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const MENU_ITEMS = [
  { label: 'Personal Information',  icon: 'person',           color: COLORS.accent },
  { label: 'Notification Settings', icon: 'notifications',    color: COLORS.warning },
  { label: 'Privacy & Security',    icon: 'shield-checkmark', color: COLORS.success },
  { label: 'Emergency Contacts',    icon: 'call',             color: COLORS.emergency },
  { label: 'Download My Data',      icon: 'download',         color: COLORS.info },
  { label: 'Help & Support',        icon: 'help-circle',      color: COLORS.accent },
];

export default function ProfileScreen() {
  const { patient, conditions, medications, reports } = useHealth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: SPACING.md, paddingBottom: 40 }}>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{patient.avatar}</Text>
          </View>
          <Text style={styles.name}>{patient.name}</Text>
          <Text style={styles.abha}>ABHA: {patient.abhaId}</Text>
          <Text style={styles.appVersion}>Health360 v1.0</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.metaValue}>{patient.bloodGroup}</Text>
              <Text style={styles.metaLabel}>Blood Group</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaValue}>{patient.age}</Text>
              <Text style={styles.metaLabel}>Age</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaValue}>{patient.dob}</Text>
              <Text style={styles.metaLabel}>DOB</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Conditions',  value: conditions.length,  icon: 'medical',   color: COLORS.warning },
            { label: 'Medications', value: medications.length, icon: 'flask',     color: COLORS.accent },
            { label: 'Reports',     value: reports.length,     icon: 'document',  color: COLORS.success },
          ].map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Ionicons name={s.icon} size={22} color={s.color} />
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Emergency Contact */}
        <View style={styles.emergencyCard}>
          <Ionicons name="call" size={18} color={COLORS.emergency} />
          <View style={{ flex: 1 }}>
            <Text style={styles.ecLabel}>Emergency Contact</Text>
            <Text style={styles.ecName}>
              {patient.emergencyContact.name} ({patient.emergencyContact.relation})
            </Text>
            <Text style={styles.ecPhone}>{patient.emergencyContact.phone}</Text>
          </View>
        </View>

        {/* Settings Menu */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                idx < MENU_ITEMS.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: COLORS.cardBorder,
                },
              ]}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.logoutBtn}>
          <Ionicons name="log-out" size={18} color={COLORS.emergency} />
          <Text style={styles.logoutText}>Sign Out of Health360</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footer}>
          Health360 • Powered by AI • Built for Emergencies
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },

  // ── Profile Card ─────────────────────────────────────────
  profileCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.accent + '30',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.accent,
    marginBottom: SPACING.sm,
  },
  avatarText: { color: COLORS.accent, fontSize: 28, fontWeight: '700' },
  name: { color: COLORS.textPrimary, fontSize: 20, fontWeight: '700' },
  abha: { color: COLORS.accent, fontSize: 12, marginTop: 4 },
  appVersion: {
    color: COLORS.textMuted,
    fontSize: 10,
    letterSpacing: 0.5,
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  metaItem: { alignItems: 'center' },
  metaValue: { color: COLORS.textPrimary, fontWeight: '700', fontSize: 14 },
  metaLabel: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  metaDivider: { width: 1, height: 30, backgroundColor: COLORS.cardBorder },

  // ── Stats ────────────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  statValue: { color: COLORS.textPrimary, fontWeight: '700', fontSize: 18 },
  statLabel: { color: COLORS.textSecondary, fontSize: 10 },

  // ── Emergency Contact ────────────────────────────────────
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.emergency + '10',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.emergency + '40',
    marginBottom: SPACING.md,
  },
  ecLabel: { color: COLORS.emergency, fontSize: 11, fontWeight: '700' },
  ecName: { color: COLORS.textPrimary, fontWeight: '600', fontSize: 13 },
  ecPhone: { color: COLORS.textSecondary, fontSize: 12 },

  // ── Menu ─────────────────────────────────────────────────
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  menuCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: SPACING.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: { flex: 1, color: COLORS.textPrimary, fontSize: 14, fontWeight: '500' },

  // ── Sign Out ─────────────────────────────────────────────
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.emergency + '15',
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.emergency + '40',
    marginBottom: SPACING.md,
  },
  logoutText: { color: COLORS.emergency, fontWeight: '700', fontSize: 15 },

  // ── Footer ───────────────────────────────────────────────
  footer: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0.3,
    marginTop: SPACING.sm,
  },
});