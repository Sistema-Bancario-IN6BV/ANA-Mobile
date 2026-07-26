import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, spacing } from '../constants/theme';

// Mobile reading of the "Lamplight Pulse" signature: three amber bars that
// breathe in sequence, read as both a heartbeat and a flickering porch light.
export const LamplightPulse = ({ label = 'Cargando…', size = 'md' }) => {
  const values = useRef([0, 1, 2].map(() => new Animated.Value(0.4))).current;

  useEffect(() => {
    const loops = values.map((value, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 160),
          Animated.timing(value, { toValue: 1, duration: 420, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(value, { toValue: 0.4, duration: 420, easing: Easing.in(Easing.quad), useNativeDriver: true }),
          Animated.delay((2 - i) * 160),
        ])
      )
    );
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [values]);

  const barHeight = size === 'sm' ? 18 : 28;

  return (
    <View style={styles.wrap} accessibilityRole="progressbar">
      <View style={styles.bars}>
        {values.map((value, i) => (
          <Animated.View
            key={i}
            style={[
              styles.bar,
              { height: barHeight, transform: [{ scaleY: value }], opacity: value },
            ]}
          />
        ))}
      </View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 28,
  },
  bar: {
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.lamplight,
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.inkSoft,
  },
});
