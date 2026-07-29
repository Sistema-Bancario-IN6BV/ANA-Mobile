import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../constants/theme';

const TONES = {
  error: { bg: colors.clayDim, fg: colors.ember },
  success: { bg: colors.sageDim, fg: '#3D5642' },
  info: { bg: colors.parchmentDim, fg: colors.inkSoft },
};

export const Banner = ({ tone = 'error', children }) => {
  if (!children) return null;
  const t = TONES[tone];
  return (
    <View style={[styles.banner, { backgroundColor: t.bg }]}>
      <Text style={[styles.text, { color: t.fg }]}>{children}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  text: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
  },
});
