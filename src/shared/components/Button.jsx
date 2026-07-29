import { ActivityIndicator, Animated, Pressable, Text } from 'react-native';
import { useRef } from 'react';
import { colors } from '../constants/theme';

const VARIANTS = {
  primary: { bg: 'bg-lamplight',  fg: colors.dusk700,    textClass: 'text-dusk-700' },
  dusk:    { bg: 'bg-dusk',       fg: colors.parchment,  textClass: 'text-parchment' },
  ghost:   { bg: 'bg-transparent',fg: colors.ink,        textClass: 'text-ink',    extra: 'border border-border' },
  danger:  { bg: 'bg-ember',      fg: colors.white,      textClass: 'text-white' },
};

export const Button = ({ title, onPress, variant = 'primary', loading, disabled, size = 'md', className, style }) => {
  const v = VARIANTS[variant];
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 50 }).start();
  const onPressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }).start();

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled || loading}
        className={[
          'rounded-full items-center justify-center',
          'min-h-[48px] px-6',
          size === 'lg' ? 'min-h-[56px] px-8' : '',
          size === 'sm' ? 'min-h-[36px] px-4' : '',
          v.bg,
          v.extra || '',
          (disabled || loading) ? 'opacity-55' : '',
          className || '',
        ].join(' ')}
      >
        {loading ? (
          <ActivityIndicator color={v.fg} />
        ) : (
          <Text
            className={`font-bodyBold text-[16px] ${v.textClass} ${size === 'lg' ? 'text-[18px]' : ''} ${size === 'sm' ? 'text-[14px]' : ''}`}
          >
            {title}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
};
