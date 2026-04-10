import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';

const SectionCard = ({
  title,
  icon = '📄',
  children,
  badge = null,
  badgeColor = COLORS.primary,
  collapsible = false,
  defaultExpanded = true,
  accentColor = COLORS.primary,
  style = {},
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const toggleExpanded = () => {
    if (collapsible) setExpanded((prev) => !prev);
  };

  return (
    <View style={[styles.card, style]}>
      {/* Left accent bar */}
      <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

      <View style={styles.inner}>
        {/* Header */}
        <TouchableOpacity
          style={styles.header}
          onPress={toggleExpanded}
          activeOpacity={collapsible ? 0.7 : 1}
          disabled={!collapsible}
        >
          <View style={[styles.iconCircle, { backgroundColor: accentColor + '20' }]}>
            <Text style={styles.icon}>{icon}</Text>
          </View>

          <Text style={styles.title}>{title}</Text>

          {badge !== null && (
            <View style={[styles.badge, { backgroundColor: badgeColor }]}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          )}

          {collapsible && (
            <Text style={[styles.chevron, { color: accentColor }]}>
              {expanded ? '▲' : '▼'}
            </Text>
          )}
        </TouchableOpacity>

        {/* Divider */}
        {expanded && <View style={styles.divider} />}

        {/* Content */}
        {expanded && <View style={styles.content}>{children}</View>}
      </View>
    </View>
  );
};

// ── Utility sub-components ──────────────────────────────────────────────────

SectionCard.Row = ({ label, value, valueColor = COLORS.textPrimary, icon = null }) => (
  <View style={rowStyles.row}>
    {icon ? <Text style={rowStyles.rowIcon}>{icon}</Text> : null}
    <Text style={rowStyles.label}>{label}</Text>
    <Text style={[rowStyles.value, { color: valueColor }]}>{value}</Text>
  </View>
);

SectionCard.Tag = ({ label, color = COLORS.primary }) => (
  <View style={[tagStyles.tag, { backgroundColor: color + '18', borderColor: color + '40' }]}>
    <Text style={[tagStyles.tagText, { color }]}>{label}</Text>
  </View>
);

SectionCard.TagRow = ({ tags = [], color = COLORS.primary }) => (
  <View style={tagStyles.tagRow}>
    {tags.map((tag, i) => (
      <SectionCard.Tag key={i} label={tag} color={color} />
    ))}
  </View>
);

SectionCard.Alert = ({ message, severity = 'warning' }) => {
  const colors = {
    warning: { bg: '#FFF3CD', border: '#FFC107', text: '#856404', icon: '⚠️' },
    danger:  { bg: '#F8D7DA', border: '#DC3545', text: '#721C24', icon: '🚨' },
    info:    { bg: '#D1ECF1', border: '#17A2B8', text: '#0C5460', icon: 'ℹ️' },
    success: { bg: '#D4EDDA', border: '#28A745', text: '#155724', icon: '✅' },
  };
  const c = colors[severity] || colors.info;
  return (
    <View style={[alertStyles.alert, { backgroundColor: c.bg, borderLeftColor: c.border }]}>
      <Text style={alertStyles.alertIcon}>{c.icon}</Text>
      <Text style={[alertStyles.alertText, { color: c.text }]}>{message}</Text>
    </View>
  );
};

// ── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    flexDirection: 'row',
    shadowColor: COLORS.shadow || '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden',
  },
  accentBar: {
    width: 4,
    borderTopLeftRadius: BORDER_RADIUS.lg,
    borderBottomLeftRadius: BORDER_RADIUS.lg,
  },
  inner: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  icon: {
    fontSize: 18,
  },
  title: {
    flex: 1,
    fontSize: FONTS.size.md,
    fontWeight: FONTS.weight.bold,
    color: COLORS.textPrimary,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.pill,
    marginLeft: SPACING.xs,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: FONTS.size.xs,
    fontWeight: FONTS.weight.bold,
  },
  chevron: {
    fontSize: 12,
    marginLeft: SPACING.sm,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border || '#E5E5E5',
    marginVertical: SPACING.sm,
  },
  content: {
    paddingBottom: SPACING.xs,
  },
});

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  rowIcon: {
    fontSize: 14,
    marginRight: SPACING.xs,
  },
  label: {
    flex: 1,
    fontSize: FONTS.size.sm,
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: FONTS.size.sm,
    fontWeight: FONTS.weight.semiBold,
    maxWidth: '55%',
    textAlign: 'right',
  },
});

const tagStyles = StyleSheet.create({
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },
  tag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    marginRight: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  tagText: {
    fontSize: FONTS.size.xs,
    fontWeight: FONTS.weight.semiBold,
  },
});

const alertStyles = StyleSheet.create({
  alert: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 3,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm,
    marginTop: SPACING.xs,
  },
  alertIcon: {
    fontSize: 14,
    marginRight: SPACING.xs,
    marginTop: 1,
  },
  alertText: {
    flex: 1,
    fontSize: FONTS.size.xs,
    lineHeight: 18,
  },
});

export default SectionCard;