import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useHealth } from '../context/HealthContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const TYPE_CONFIG = {
  diagnosis: { color: COLORS.warning, icon: 'medical', label: 'Diagnosis' },
  allergy: { color: COLORS.emergency, icon: 'alert-circle', label: 'Allergy' },
  checkup: { color: COLORS.success, icon: 'checkmark-circle', label: 'Checkup' },
  surgery: { color: COLORS.info, icon: 'bandage', label: 'Surgery' },
};

export default function TimelineScreen() {
  const { timeline, patient } = useHealth();
  const sorted = [...timeline].sort((a, b) => parseInt(b.year) - parseInt(a.year));

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Medical Timeline</Text>
      <Text style={styles.subtitle}>{patient.name}'s complete health history</Text>
      <ScrollView contentContainerStyle={{ padding: SPACING.md, paddingBottom: 40 }}>
        {sorted.map((item, idx) => {
          const config = TYPE_CONFIG[item.type] || TYPE_CONFIG.checkup;
          return (
            <View key={item.id} style={styles.timelineItem}>
              {/* Year + Line */}
              <View style={styles.leftCol}>
                <Text style={styles.year}>{item.year}</Text>
                <View style={[styles.dot, { backgroundColor: config.color }]} />
                {idx < sorted.length - 1 && <View style={styles.line} />}
              </View>

              {/* Content */}
              <View style={[styles.card, { borderLeftColor: config.color }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.typeIcon, { backgroundColor: config.color + '20' }]}>
                    <Ionicons name={config.icon} size={16} color={config.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.eventName}>{item.event}</Text>
                    <Text style={styles.hospital}>{item.hospital}</Text>
                  </View>
                  <View style={[styles.typeBadge, { backgroundColor: config.color + '20' }]}>
                    <Text style={[styles.typeText, { color: config.color }]}>{config.label}</Text>
                  </View>
                </View>
                {item.details && (
                  <Text style={styles.details}>{item.details}</Text>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  title: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '700', paddingHorizontal: SPACING.md, paddingTop: SPACING.md },
  subtitle: { color: COLORS.textSecondary, fontSize: 13, paddingHorizontal: SPACING.md, marginBottom: 4 },
  timelineItem: { flexDirection: 'row', gap: 12, marginBottom: 8 },
  leftCol: { alignItems: 'center', width: 50 },
  year: { color: COLORS.accent, fontSize: 12, fontWeight: '700', marginBottom: 6 },
  dot: { width: 14, height: 14, borderRadius: 7 },
  line: { flex: 1, width: 2, backgroundColor: COLORS.cardBorder, marginTop: 4 },
  card: {
    flex: 1, backgroundColor: COLORS.cardBg, borderRadius: RADIUS.md,
    padding: SPACING.md, borderWidth: 1, borderColor: COLORS.cardBorder,
    borderLeftWidth: 3, marginBottom: 8,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 8 },
  typeIcon: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  eventName: { color: COLORS.textPrimary, fontWeight: '700', fontSize: 13 },
  hospital: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  typeBadge: { borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 3 },
  typeText: { fontSize: 10, fontWeight: '700' },
  details: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18, borderTopWidth: 1, borderTopColor: COLORS.cardBorder, paddingTop: 8 },
});