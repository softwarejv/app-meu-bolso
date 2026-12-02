import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function AppButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
}) {
  const buttonVariant = variant === 'secondary'
    ? styles.secondary
    : variant === 'outline'
      ? styles.outline
      : variant === 'danger'
        ? styles.danger
        : styles.primary;
  const labelVariant = variant === 'secondary'
    ? styles.secondaryText
    : variant === 'outline'
      ? styles.outlineText
      : variant === 'danger'
        ? styles.dangerText
        : styles.primaryText;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.82}
      style={[styles.button, buttonVariant, (disabled || loading) && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : COLORS.primaryDark} />
      ) : (
        <Text style={[styles.text, labelVariant]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 13,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.sm + 4,
  },
  primary: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    shadowColor: '#008f72',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.16,
    shadowRadius: 9,
    elevation: 3,
  },
  secondary: { backgroundColor: '#e8f7f3', borderColor: '#e8f7f3' },
  outline: { backgroundColor: COLORS.surface, borderColor: COLORS.border },
  danger: { backgroundColor: '#fff1f0', borderColor: '#ffe1de' },
  disabled: { opacity: 0.58, shadowOpacity: 0, elevation: 0 },
  text: { fontSize: 15, lineHeight: 20, fontWeight: '700', letterSpacing: 0.15 },
  primaryText: { color: '#fff' },
  secondaryText: { color: COLORS.primaryDark },
  outlineText: { color: COLORS.text },
  dangerText: { color: COLORS.danger },
});