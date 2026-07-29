import { View } from 'react-native';
import { colors, radius } from '../constants/theme';

export const Card = ({ children, className, style, padded = true }) => (
  <View
    className={className}
    style={[
      {
        backgroundColor: colors.white,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: colors.ink,
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 3 },
        elevation: 2,
        ...(padded ? { padding: 16 } : {}),
      },
      style,
    ]}
  >
    {children}
  </View>
);
