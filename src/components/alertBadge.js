import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../constants/theme';

export default function AlertBadge({ type = 'info', label }) {
  const config = {
    critical: { color: COLORS.emergency, bg: COLORS.emergency + '20', icon: 'alert-circle' },
    warning: { color: COLORS.warning, bg: COLORS.warning + '20', icon: 'warning' },
    info: { color: COLORS.info, bg: COLORS.info + '20', icon: 'information-circle' },
    success: { color: COLORS.success, bg: COLORS.success + '20', icon: 'checkmark-circle' },
  }[type];

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Ionicons name={config.icon} size={12} color={config.color} />
      <Text style={[styles.label, { color: config.color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  label: { fontSize: 11, fontWeight: '700', textTransform: 'capitalize' },
});