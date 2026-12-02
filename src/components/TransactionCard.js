import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { formatCurrency, formatDate } from '../utils/format';

export default function TransactionCard({ item, onPress }) {
  const income = item.tipo === 'receita';
  const accent = income ? COLORS.success : COLORS.danger;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.78}
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.info}>
        <Text style={styles.desc} numberOfLines={1}>{item.descricao}</Text>
        <Text style={styles.meta} numberOfLines={1}>
          {item.categorias?.nome || 'Sem categoria'}
          <Text style={styles.dot}>  ·  </Text>
          {formatDate(item.data)}
        </Text>
      </View>
      <Text style={[styles.value, { color: accent }]} numberOfLines={1}>
        {income ? '+' : '−'} {formatCurrency(item.valor)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderColor: '#e7edef',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: 15,
    marginBottom: 10,
    minHeight: 76,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: { flex: 1, minWidth: 0, marginRight: 12 },
  desc: { color: COLORS.text, fontSize: 15, lineHeight: 20, fontWeight: '700' },
  meta: { color: COLORS.muted, fontSize: 12, lineHeight: 17, marginTop: 4 },
  dot: { color: '#a4b0b5' },
  value: { fontSize: 14, lineHeight: 19, fontWeight: '800', flexShrink: 0 },
});