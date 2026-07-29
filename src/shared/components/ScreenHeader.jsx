import { Text, View } from 'react-native';

export const ScreenHeader = ({ eyebrow, title, description, actions }) => (
  <View className="mb-6 gap-1">
    {eyebrow && (
      <Text className="font-bodyBold text-[12px] tracking-widest uppercase text-lamplight-700">
        {eyebrow}
      </Text>
    )}
    <Text className="font-display text-[28px] text-ink">{title}</Text>
    {description && (
      <Text className="font-body text-[15px] text-ink-soft mt-1">{description}</Text>
    )}
    {actions}
  </View>
);
