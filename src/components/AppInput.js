import { Text, TextInput, View, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function AppInput({ label, error, ...props }) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[styles.input, error && styles.errorInput]}
        placeholderTextColor={COLORS.muted}
        selectionColor={COLORS.primary}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  label: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    marginBottom: 7,
    letterSpacing: 0.1,
  },
  input: {
    minHeight: 52,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: '#dce4e7',
    borderRadius: RADIUS.md,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 22,
  },
  errorInput: { borderColor: COLORS.danger },
  error: { color: COLORS.danger, fontSize: 12, marginTop: 5 },
});