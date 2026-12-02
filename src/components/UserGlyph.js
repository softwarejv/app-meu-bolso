import { StyleSheet, View } from 'react-native';

export default function UserGlyph({ size = 24, color = '#008f72' }) {
  const headSize = size * 0.28;
  const bodyWidth = size * 0.58;
  const bodyHeight = size * 0.34;

  return (
    <View
      accessible={false}
      style={[styles.container, { width: size, height: size }]}
    >
      <View
        style={[
          styles.head,
          { width: headSize, height: headSize, borderRadius: headSize / 2, backgroundColor: color },
        ]}
      />
      <View
        style={[
          styles.body,
          {
            width: bodyWidth,
            height: bodyHeight,
            borderTopLeftRadius: bodyWidth / 2,
            borderTopRightRadius: bodyWidth / 2,
            backgroundColor: color,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', gap: 2 },
  head: {},
  body: {},
});