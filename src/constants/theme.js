export const APP_NAME = 'Health360';
export const COLORS = {
  // Primary Palette
  primary: '#0A1628',        // Deep navy background
  secondary: '#1A2E4A',      // Card background
  accent: '#00D4FF',         // Cyan highlight
  emergency: '#FF3B30',      // Emergency red
  warning: '#FF9500',        // Warning orange
  success: '#34C759',        // Success green

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#8E9BB5',
  textMuted: '#4A5568',

  // Cards & UI
  cardBg: '#111D33',
  cardBorder: '#1E3A5F',
  inputBg: '#0D1F35',

  // Status Colors
  critical: '#FF3B30',
  moderate: '#FF9500',
  normal: '#34C759',
  info: '#007AFF',
};

export const FONTS = {
  regular: { fontFamily: 'System', fontWeight: '400' },
  medium: { fontFamily: 'System', fontWeight: '500' },
  semiBold: { fontFamily: 'System', fontWeight: '600' },
  bold: { fontFamily: 'System', fontWeight: '700' },
};

export const SHADOWS = {
  small: {
    shadowColor: '#00D4FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#00D4FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  emergency: {
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};