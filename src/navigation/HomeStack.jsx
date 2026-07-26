import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors, fonts } from '../shared/constants/theme';
import { HomeScreen } from '../features/home/screens/HomeScreen';
import { GlucoseScreen } from '../features/glucose/screens/GlucoseScreen';
import { BloodPressureScreen } from '../features/bloodPressure/screens/BloodPressureScreen';
import { HealthRegistrationScreen } from '../features/health/screens/HealthRegistrationScreen';
import { CaregiversScreen } from '../features/caregivers/screens/CaregiversScreen';
import { AlertsScreen } from '../features/alerts/screens/AlertsScreen';
import { AdminUsersScreen } from '../features/users/screens/AdminUsersScreen';
import { ScanScreen } from '../features/ana/screens/ScanScreen';
import { MedicationsScreen } from '../features/medications/screens/MedicationsScreen';

const Stack = createNativeStackNavigator();

const headerOptions = {
  headerStyle: { backgroundColor: colors.navy },
  headerTintColor: colors.white,
  headerTitleStyle: { fontFamily: fonts.bodyBold },
  headerBackTitle: '',
};

export const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen
      name="HealthRegistration"
      component={HealthRegistrationScreen}
      options={{ title: 'Registrar Vitales', headerShown: false }}
    />
    <Stack.Screen name="Glucose" component={GlucoseScreen} options={{ title: 'Glucosa', ...headerOptions }} />
    <Stack.Screen
      name="BloodPressure"
      component={BloodPressureScreen}
      options={{ title: 'Presión arterial', ...headerOptions }}
    />
    <Stack.Screen name="Caregivers" component={CaregiversScreen} options={{ title: 'Cuidadores', ...headerOptions }} />
    <Stack.Screen name="Scan" component={ScanScreen} options={{ title: 'Escanear', ...headerOptions }} />
    <Stack.Screen name="Medications" component={MedicationsScreen} options={{ title: 'Medicamentos', ...headerOptions }} />
    <Stack.Screen name="Alerts" component={AlertsScreen} options={{ title: 'Alertas', ...headerOptions }} />
    <Stack.Screen name="Users" component={AdminUsersScreen} options={{ title: 'Usuarios', ...headerOptions }} />
  </Stack.Navigator>
);
