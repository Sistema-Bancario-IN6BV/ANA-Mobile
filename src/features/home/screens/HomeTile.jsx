import { Animated, Pressable, Text, View } from 'react-native';
import { useRef, useEffect } from 'react';
import { Card } from '../../../shared/components';
import { colors } from '../../../shared/constants/theme';

export const HomeTile = ({ icon: Icon, iconBg, iconColor, title, desc, onPress, delay = 0 }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 380, delay, useNativeDriver: true }),
      Animated.spring(translateY, { toValue: 0, delay, tension: 80, friction: 10, useNativeDriver: true }),
    ]).start();
  }, []);

  const onPressIn = () =>
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 50 }).start();
  const onPressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 30 }).start();

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }, { scale }], width: '48%' }}>
      <Pressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
        <Card style={{ gap: 10, minHeight: 120 }}>
          <View
            className="w-12 h-12 rounded-xl items-center justify-center"
            style={{ backgroundColor: iconBg || colors.md.primaryContainer + '33' }}
          >
            <Icon size={22} color={iconColor || colors.md.primary} strokeWidth={1.75} />
          </View>
          <Text className="font-bodyBold text-[15px] text-ink">{title}</Text>
          <Text className="font-body text-[12px] text-ink-soft">{desc}</Text>
        </Card>
      </Pressable>
    </Animated.View>
  );
};
