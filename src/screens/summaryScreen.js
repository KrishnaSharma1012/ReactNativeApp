import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useHealth } from '../context/HealthContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const TABS = ['Overview', 'Allergies', 'Medications', 'Alerts'];

export default function SummaryScreen() {
  const { patient, conditions, allergies, medications, alerts, aiSummary } = useHealth();
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Health Summary</Text>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar} contentContainerStyle={{ gap: 8, paddingHorizontal: SPACING.md }}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={{ padding: SPACING.md, paddingBottom: 40 }}>

        {activeTab === 'Overview' && (
          <>
            <View style={styles.aiCard}>
              <View style={styles.aiHeader}>
                <Ionicons name="sparkles" size={18} color={COLORS.accent} />
                <Text style={styles.aiLabel}>AI Generated Overview</Text>
              </View>
              <Text style={styles.aiText}>{aiSummary.overview}</Text>
              <Text style={styles.aiDate}>Updated: {aiSummary.generatedAt}</Text>
            </View>
            <Text style={styles.sectionTitle}>Active Conditions</Text>
            {conditions.map((c) => (
              <View key={c.id} style={styles.itemCard}>
                <Text style={{ fontSize: 24 }}>{c.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{c.name}</Text>
                  <Text style={styles.itemSub}>Diagnosed since {c.since}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: COLORS.warning + '20' }]}>
                  <Text style={[styles.badgeText, { color: COLORS.warning }]}>{c.severity}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === 'Allergies' && (
          <>
            <View style={styles.warnBanner}>
              <Ionicons name="warning" size={18} color={COLORS.emergency} />
              <Text style={styles.warnText}>
                {allergies.filter((a) => a.severity === 'critical').length} Critical Drug Allergies
              </Text>
            </View>
            {allergies.map((a) => (
              <View key={a.id} style={[styles.itemCard,
                a.severity === 'critical' && { borderColor: COLORS.emergency + '50' }]}>
                <View style={[styles.allergyIcon,
                  { backgroundColor: a.severity === 'critical' ? COLORS.emergency + '20' : COLORS.warning + '20' }]}>
                  <Ionicons
                    name="alert-circle"
                    size={22}
                    color={a.severity === 'critical' ? COLORS.emergency : COLORS.warning}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{a.name}</Text>
                  <Text style={styles.itemSub}>{a.type} • Reaction: {a.reaction}</Text>
                </View>
                <View style={[styles.badge,
                  { backgroundColor: a.severity === 'critical' ? COLORS.emergency + '20' : COLORS.warning + '20' }]}>
                  <Text style={[styles.badgeText,
                    { color: a.severity === 'critical' ? COLORS.emergency : COLORS.warning }]}>
                    {a.severity}
                  </Text>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === 'Medications' && (
          <>
            <Text style={styles.sectionTitle}>Current Medications ({medications.length})</Text>
            {medications.map((m) => (
              <View key={m.id} style={styles.itemCard}>
                <View style={styles.medIcon}>
                  <Ionicons name="medical" size={22} color={COLORS.accent} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{m.name} — {m.dose}</Text>
                  <Text style={styles.itemSub}>{m.frequency}</Text>
                  <Text style={[styles.itemSub, { color: COLORS.accent }]}>For: {m.for}</Text>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === 'Alerts' && (
          <>
            {alerts.map((alert) => (
              <View key={alert.id} style={[styles.alertCard,
                { borderColor: alert.type === 'critical' ? COLORS.emergency + '50'
                  : alert.type === 'warning' ? COLORS.warning + '50' : COLORS.info + '50' }]}>
                <Text style={[styles.alertTitle,
                  { color: alert.type === 'critical' ? COLORS.emergency
                    : alert.type === 'warning' ? COLORS.warning : COLORS.info }]}>
                  {alert.title}
                </Text>
                <Text style={styles.alertMessage}>{alert.message}</Text>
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
  title: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '700', padding: SPACING.md, paddingBottom: 8 },
  tabBar: { maxHeight: 52, marginBottom: 4 },
  tab: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: RADIUS.full, backgroundColor: COLORS.cardBg,
    borderWidth: 1, borderColor: COLORS.cardBorder,
  },
  tabActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  tabText: { color: COLORS.textSecondary, fontWeight: '600', fontSize: 13 },
  tabTextActive: { color: COLORS.primary },
  aiCard: {
    backgroundColor: COLORS.cardBg, borderRadius: RADIUS.lg,
    padding: SPACING.md, borderWidth: 1, borderColor: COLORS.accent + '40',
    marginBottom: SPACING.md,
  },
  aiHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  aiLabel: { color: COLORS.accent, fontWeight: '700', fontSize: 14 },
  aiText: { color: COLORS.textPrimary, fontSize: 13, lineHeight: 20 },
  aiDate: { color: COLORS.textMuted, fontSize: 11, marginTop: 8 },
  sectionTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: SPACING.sm },
  itemCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: COLORS.cardBg, borderRadius: RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.sm,
    borderWidth: 1, borderColor: COLORS.cardBorder,
  },
  itemName: { color: COLORS.textPrimary, fontWeight: '600', fontSize: 14 },
  itemSub: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  badge: { borderRadius: RADIUS.full, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 11, fontWeight: '700', textTransform: 'capitalize' },
  warnBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: COLORS.emergency + '15', padding: SPACING.md,
    borderRadius: RADIUS.md, marginBottom: SPACING.md,
    borderWidth: 1, borderColor: COLORS.emergency + '40',
  },
  warnText: { color: COLORS.emergency, fontWeight: '700', fontSize: 13 },
  allergyIcon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  medIcon: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: COLORS.accent + '20', alignItems: 'center', justifyContent: 'center',
  },
  alertCard: {
    backgroundColor: COLORS.cardBg, borderRadius: RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.sm, borderWidth: 1,
  },
  alertTitle: { fontWeight: '700', fontSize: 14, marginBottom: 6 },
  alertMessage: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 18 },
});