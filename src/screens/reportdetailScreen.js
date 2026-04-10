import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

export default function ReportDetailScreen({ route }) {
  const report = route?.params?.report || {
    name: 'Sample Report',
    date: '01 Jan 2024',
    type: 'Lab Report',
    hospital: 'Apollo Hospital',
    findings: 'No specific findings available.',
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: SPACING.md, paddingBottom: 40 }}>
        <View style={styles.iconBox}>
          <Ionicons name="document-text" size={48} color={COLORS.accent} />
        </View>
        <Text style={styles.reportName}>{report.name}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{report.type}</Text>
          <Text style={styles.metaDot}>•</Text>
          <Text style={styles.metaText}>{report.date}</Text>
          <Text style={styles.metaDot}>•</Text>
          <Text style={styles.metaText}>{report.hospital}</Text>
        </View>
        <View style={styles.divider} />
        <Text style={styles.sectionLabel}>AI Extracted Findings</Text>
        <Text style={styles.findings}>{report.findings}</Text>
        <View style={styles.processedCard}>
          <Ionicons name="sparkles" size={18} color={COLORS.accent} />
          <Text style={styles.processedText}>Processed by AI — {report.date}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  iconBox: { alignItems: 'center', marginVertical: SPACING.lg },
  reportName: { color: COLORS.textPrimary, fontSize: 20, fontWeight: '700', textAlign: 'center' },
  metaRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 },
  metaText: { color: COLORS.textSecondary, fontSize: 13 },
  metaDot: { color: COLORS.textMuted, fontSize: 13 },
  divider: { height: 1, backgroundColor: COLORS.cardBorder, marginVertical: SPACING.md },
  sectionLabel: { color: COLORS.accent, fontSize: 13, fontWeight: '700', marginBottom: 8 },
  findings: { color: COLORS.textPrimary, fontSize: 14, lineHeight: 22 },
  processedCard: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: COLORS.accent + '15', borderRadius: RADIUS.md,
    padding: SPACING.md, marginTop: SPACING.lg,
    borderWidth: 1, borderColor: COLORS.accent + '40',
  },
  processedText: { color: COLORS.accent, fontWeight: '600', fontSize: 13 },
});