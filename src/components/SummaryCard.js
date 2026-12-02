import { Text, StyleSheet } from 'react-native';
import AppCard from './AppCard';
import { COLORS, SPACING } from '../constants/theme';
import { formatCurrency } from '../utils/format';

export default function SummaryCard({ title, value, type }) {
  const isIncome = String(type).toLowerCase() === 'receita';
  const accent = isIncome ? COLORS.success : COLORS.danger;

  return (
    <AppCard style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, { color: accent }]}>{formatCurrency(value)}</Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    padding: SPACING.md,
    marginBottom: 0,
    borderRadius: 17,
  },
  title: { color: COLORS.muted, fontSize: 13, fontWeight: '600' },
  value: { fontSize: 19, lineHeight: 25, fontWeight: '800', marginTop: 7 },
});