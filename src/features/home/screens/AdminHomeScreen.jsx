import { StyleSheet, View } from 'react-native';
import { Screen, ScreenHeader } from '../../../shared/components';
import { spacing } from '../../../shared/constants/theme';
import { useAuth } from '../../../shared/hooks/useAuth';
import { HomeTile } from './HomeTile';
import { Bell, Camera, Droplets, HeartPulse, Pill, ShieldCheck, Users } from 'lucide-react-native';
import { colors } from '../../../shared/constants/theme';

const md = colors.md;

export const AdminHomeScreen = ({ navigation }) => {
  const { user } = useAuth();

  return (
    <Screen>
      <ScreenHeader eyebrow="Administración" title={`Hola, ${user?.username || ''}`} description="Vista general del sistema ANA." />
      <View style={styles.grid}>
        <HomeTile icon={ShieldCheck} iconBg={md.primaryContainer + '33'}   iconColor={md.primary}   title="Usuarios y roles"    desc="Administra cuentas"         onPress={() => navigation.navigate('Users')} />
        <HomeTile icon={Users}       iconBg={md.primaryContainer + '33'}   iconColor={md.primary}   title="Vínculos cuidador"   desc="Adulto mayor–cuidador"       onPress={() => navigation.navigate('Caregivers')} />
        <HomeTile icon={Droplets}    iconBg={md.primaryContainer + '33'}   iconColor={md.primary}   title="Glucosa"             desc="Todas las lecturas"          onPress={() => navigation.navigate('Glucose')} />
        <HomeTile icon={HeartPulse}  iconBg={md.secondaryContainer + '33'} iconColor={md.secondary} title="Presión arterial"    desc="Todas las lecturas"          onPress={() => navigation.navigate('BloodPressure')} />
        <HomeTile icon={Bell}        iconBg={md.tertiaryContainer + '33'}  iconColor={md.tertiary}  title="Alertas"             desc="Monitoreo de riesgo"         onPress={() => navigation.navigate('Alerts')} />
        <HomeTile icon={Camera}      iconBg={md.secondaryContainer + '33'} iconColor={md.secondary} title="Escanear"            desc="Detectar riesgos o leer un documento" onPress={() => navigation.navigate('Scan')} />
        <HomeTile icon={Pill}        iconBg={md.primaryContainer + '33'}   iconColor={md.primary}   title="Medicamentos"        desc="Todos los registros"         onPress={() => navigation.navigate('Medications')} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
});
