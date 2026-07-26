import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, fonts } from '../shared/constants/theme';
import { useAuth } from '../shared/hooks/useAuth';
import { ADMIN_ROLE, CAREGIVER_ROLE, ELDERLY_ROLE } from '../shared/constants/roles';
import { HomeStack } from './HomeStack';
import { ChatScreen } from '../features/ana/screens/ChatScreen';
import { AlertsScreen } from '../features/alerts/screens/AlertsScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { Home, MessageCircle, Bell, User } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

const tabIcon = (Icon) =>
  ({ color, size }) => <Icon size={size} color={color} strokeWidth={2} />;

export const AppTabs = () => {
  const { role } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.outline,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: { fontFamily: fonts.bodySemiBold, fontSize: 12 },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: 'Inicio', tabBarIcon: tabIcon(Home) }}
      />

      {role === ELDERLY_ROLE && (
        <Tab.Screen
          name="Ana"
          component={ChatScreen}
          options={{ title: 'ANA', tabBarIcon: tabIcon(MessageCircle) }}
        />
      )}

      {(role === CAREGIVER_ROLE || role === ADMIN_ROLE) && (
        <Tab.Screen
          name="AlertsTab"
          component={AlertsScreen}
          options={{ title: 'Alertas', tabBarIcon: tabIcon(Bell) }}
        />
      )}

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Perfil', tabBarIcon: tabIcon(User) }}
      />
    </Tab.Navigator>
  );
};
