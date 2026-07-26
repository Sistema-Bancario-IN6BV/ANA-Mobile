import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../constants/theme';

export const Badge = ({ children, color = colors.dusk, soft = false }) => (
  <View style={[styles.badge, { backgroundColor: soft ? `${color}22` : color }]}>
    <Text style={[styles.text, { color: soft ? color : colors.parchment }]}>{children}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
  },
});
