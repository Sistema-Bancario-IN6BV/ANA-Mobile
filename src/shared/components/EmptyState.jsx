import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, spacing } from '../constants/theme';

export const EmptyState = ({ title, description, action }) => (
  <View style={styles.wrap}>
    <View style={styles.glow} />
    <Text style={styles.title}>{title}</Text>
    {description && <Text style={styles.desc}>{description}</Text>}
    {action}
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    padding: spacing.xxl,
    gap: spacing.md,
  },
  glow: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.lamplightDim,
    opacity: 0.6,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.ink,
    textAlign: 'center',
  },
  desc: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.inkSoft,
    textAlign: 'center',
    maxWidth: 280,
  },
});
