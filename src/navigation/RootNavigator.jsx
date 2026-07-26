import { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View } from 'react-native';
import { useAuthStore } from '../shared/store/authStore';
import { useAuth } from '../shared/hooks/useAuth';
import { LamplightPulse, Screen } from '../shared/components';
import { registerForAlertNotifications } from '../shared/notifications/pushNotifications';
import { pushTokensApi } from '../shared/api';
import { AuthStack } from './AuthStack';
import { AppTabs } from './AppTabs';

export const RootNavigator = () => {
  const hydrate = useAuthStore((s) => s.hydrate);
  const { hydrated, isAuthenticated } = useAuth();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Registra el dispositivo para recibir push de alertas (además del email)
  // en cuanto hay una sesión activa — sirve para cualquier rol, ya que la
  // notificación se dirige al cuidador principal del abuelo correspondiente.
  useEffect(() => {
    if (!isAuthenticated) return;
    registerForAlertNotifications()
      .then((token) => token && pushTokensApi.register(token))
      .catch(() => {});
  }, [isAuthenticated]);

  if (!hydrated) {
    return (
      <Screen scroll={false}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <LamplightPulse label="Preparando ANA…" />
        </View>
      </Screen>
    );
  }

  return <NavigationContainer>{isAuthenticated ? <AppTabs /> : <AuthStack />}</NavigationContainer>;
};
