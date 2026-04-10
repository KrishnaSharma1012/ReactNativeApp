import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useHealth } from '../context/HealthContext';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../constants/theme';

export default function HomeScreen({ navigation }) {
  const { patient, conditions, allergies, alerts, aiSummary } = useHealth();

  const criticalAlerts = alerts.filter((a) => a.type === 'critical');

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appTitle}>Health360</Text>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.patientName}>{patient.name}</Text>
            <Text style={styles.abhaId}>ABHA: {patient.abhaId}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{patient.avatar}</Text>
          </View>
        </View>

        {/* AI Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="sparkles" size={18} color={COLORS.accent} />
            <Text style={styles.summaryLabel}>AI Health Summary</Text>
            <View style={styles.confidenceBadge}>
              <Text style={styles.confidenceText}>
                {aiSummary.confidence}% confident
              </Text>
            </View>
          </View>
          <Text style={styles.summaryText}>{aiSummary.overview}</Text>
          <Text style={styles.summaryDate}>Generated: {aiSummary.generatedAt}</Text>
        </View>

        {/* Critical Alerts Banner */}
        {criticalAlerts.length > 0 && (
          <View style={styles.alertBanner}>
            <Ionicons name="warning" size={20} color={COLORS.emergency} />
            <Text style={styles.alertBannerText}>
              {criticalAlerts.length} Critical Alert
              {criticalAlerts.length > 1 ? 's' : ''} — Tap Emergency for details
            </Text>
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Conditions', value: conditions.length, icon: 'medical', color: COLORS.warning },
            { label: 'Allergies', value: allergies.length, icon: 'alert-circle', color: COLORS.emergency },
            { label: 'Blood Group', value: patient.bloodGroup, icon: 'water', color: COLORS.info },
            { label: 'Age', value: patient.age, icon: 'person', color: COLORS.accent },
          ].map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Ionicons name={stat.icon} size={20} color={stat.color} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Active Conditions */}
        <Text style={styles.sectionTitle}>Active Conditions</Text>
        {conditions.map((c) => (
          <View key={c.id} style={styles.conditionCard}>
            <Text style={styles.conditionIcon}>{c.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.conditionName}>{c.name}</Text>
              <Text style={styles.conditionSince}>Since {c.since}</Text>
            </View>
            <View
              style={[
                styles.severityBadge,
                {
                  backgroundColor:
                    c.severity === 'moderate'
                      ? COLORS.warning + '22'
                      : COLORS.success + '22',
                },
              ]}
            >
              <Text
                style={[
                  styles.severityText,
                  {
                    color:
                      c.severity === 'moderate' ? COLORS.warning : COLORS.success,
                  },
                ]}
              >
                {c.severity}
              </Text>
            </View>
          </View>
        ))}

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsRow}>
          {[
            { label: 'View Summary', icon: 'document-text', screen: 'Summary', color: COLORS.accent },
            { label: 'Upload Report', icon: 'cloud-upload', screen: 'Upload', color: COLORS.success },
            { label: 'Emergency', icon: 'warning', screen: 'Emergency', color: COLORS.emergency },
            { label: 'Timeline', icon: 'time', screen: 'Timeline', color: COLORS.warning },
          ].map((action) => (
            <TouchableOpacity
              key={action.label}
              style={styles.actionCard}
              onPress={() => navigation.navigate(action.screen)}
            >
              <Ionicons name={action.icon} size={28} color={action.color} />
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },

  // ── Header ──────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    paddingTop: SPACING.sm,
  },
  appTitle: {
    color: COLORS.accent,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  greeting: { color: COLORS.textSecondary, fontSize: 13 },
  patientName: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    marginTop: 2,
  },
  abhaId: { color: COLORS.accent, fontSize: 11, marginTop: 2 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.accent + '30',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  avatarText: { color: COLORS.accent, fontSize: 18, fontWeight: '700' },

  // ── AI Summary ───────────────────────────────────────────
  summaryCard: {
    margin: SPACING.md,
    marginTop: 0,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.accent + '40',
    ...SHADOWS.small,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 6,
  },
  summaryLabel: { color: COLORS.accent, fontWeight: '700', fontSize: 14, flex: 1 },
  confidenceBadge: {
    backgroundColor: COLORS.success + '20',
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  confidenceText: { color: COLORS.success, fontSize: 11, fontWeight: '600' },
  summaryText: { color: COLORS.textPrimary, fontSize: 13, lineHeight: 20 },
  summaryDate: { color: COLORS.textMuted, fontSize: 11, marginTop: 8 },

  // ── Alert Banner ─────────────────────────────────────────
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.emergency + '15',
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    padding: SPACING.sm + 4,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.emergency + '40',
  },
  alertBannerText: {
    color: COLORS.emergency,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },

  // ── Stats ────────────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  statValue: { color: COLORS.textPrimary, fontWeight: '700', fontSize: 16 },
  statLabel: { color: COLORS.textSecondary, fontSize: 10 },

  // ── Conditions ───────────────────────────────────────────
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    marginTop: 4,
  },
  conditionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.cardBg,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  conditionIcon: { fontSize: 24 },
  conditionName: { color: COLORS.textPrimary, fontWeight: '600', fontSize: 14 },
  conditionSince: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  severityBadge: {
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  severityText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },

  // ── Quick Actions ────────────────────────────────────────
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  actionCard: {
    width: '47%',
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  actionLabel: { color: COLORS.textPrimary, fontSize: 12, fontWeight: '600' },
});