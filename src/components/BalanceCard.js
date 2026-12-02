import { Text, StyleSheet } from 'react-native';
import AppCard from './AppCard';
import { COLORS, SPACING } from '../constants/theme';
import { formatCurrency } from '../utils/format';

export default function BalanceCard({ balance }) {
  return (
    <AppCard style={styles.card}>
      <Text style={styles.label}>SALDO ATUAL</Text>
      <Text style={styles.value}>{formatCurrency(balance)}</Text>
      <Text style={styles.caption}>Receitas menos despesas</Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.text,
    borderColor: COLORS.text,
    borderRadius: 22,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    shadowColor: '#17242b',
    shadowOpacity: 0.14,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  label: {
    color: '#c8d1d5',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  value: {
    color: '#fff',
    fontSize: 34,
    lineHeight: 42,
    fontWeight: '800',
    marginTop: 7,
    fontVariant: ['tabular-nums'],
  },
  caption: { color: '#c8d1d5', fontSize: 13, marginTop: 4 },
});