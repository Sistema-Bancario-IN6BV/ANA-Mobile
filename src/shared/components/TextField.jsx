import { forwardRef } from 'react';
import { Text, TextInput, View } from 'react-native';
import { colors } from '../constants/theme';

export const TextField = forwardRef(({ label, error, hint, style, ...rest }, ref) => (
  <View className="gap-1 w-full">
    {label && (
      <Text className="font-bodyBold text-[14px] text-ink-soft">{label}</Text>
    )}
    <TextInput
      ref={ref}
      className={[
        'font-body text-[16px] min-h-[48px] rounded-xl px-4',
        'bg-white text-ink border-[1.5px]',
        error ? 'border-clay' : 'border-border',
      ].join(' ')}
      placeholderTextColor={colors.inkSoft}
      style={style}
      {...rest}
    />
    {hint && !error && (
      <Text className="text-[13px] text-ink-soft">{hint}</Text>
    )}
    {error && (
      <Text className="text-[13px] text-clay font-bodyBold">{error}</Text>
    )}
  </View>
));

TextField.displayName = 'TextField';
