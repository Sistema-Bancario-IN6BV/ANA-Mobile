import { StyleSheet, View } from 'react-native';
import { Screen, ScreenHeader } from '../../../shared/components';
import { spacing } from '../../../shared/constants/theme';
import { useAuth } from '../../../shared/hooks/useAuth';
import { HomeTile } from './HomeTile';
import { Bell, Camera, Droplets, HeartPulse, Pill, Users } from 'lucide-react-native';
import { colors } from '../../../shared/constants/theme';

const md = colors.md;

export const CaregiverHomeScreen = ({ navigation }) => {
  const { user } = useAuth();

  return (
    <Screen>
      <ScreenHeader eyebrow="Panel de cuidado" title={`Hola, ${user?.username || ''}`} description="Así está hoy la persona que acompañas." />
      <View style={styles.grid}>
        <HomeTile icon={Users}      iconBg={md.primaryContainer + '33'} iconColor={md.primary}   title="Mis adultos mayores" desc="A quién acompañas"          onPress={() => navigation.navigate('Caregivers')} />
        <HomeTile icon={Droplets}   iconBg={md.primaryContainer + '33'} iconColor={md.primary}   title="Glucosa"             desc="Lecturas recientes"          onPress={() => navigation.navigate('Glucose')} />
        <HomeTile icon={HeartPulse} iconBg={md.secondaryContainer + '33'} iconColor={md.secondary} title="Presión arterial"    desc="Lecturas recientes"          onPress={() => navigation.navigate('BloodPressure')} />
        <HomeTile icon={Bell}       iconBg={md.tertiaryContainer + '33'} iconColor={md.tertiary}  title="Alertas"             desc="Avisos que requieren atención" onPress={() => navigation.navigate('Alerts')} />
        <HomeTile icon={Camera}     iconBg={md.secondaryContainer + '33'} iconColor={md.secondary} title="Escanear"            desc="Detectar riesgos o leer un documento" onPress={() => navigation.navigate('Scan')} />
        <HomeTile icon={Pill}       iconBg={md.primaryContainer + '33'} iconColor={md.primary}   title="Medicamentos"        desc="Horarios registrados"        onPress={() => navigation.navigate('Medications')} />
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
