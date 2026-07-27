import { useAuth } from '../../../shared/hooks/useAuth';
import { ADMIN_ROLE, CAREGIVER_ROLE, ELDERLY_ROLE } from '../../../shared/constants/roles';
import { ElderlyHomeScreen } from './ElderlyHomeScreen';
import { CaregiverHomeScreen } from './CaregiverHomeScreen';
import { AdminHomeScreen } from './AdminHomeScreen';

export const HomeScreen = (props) => {
  const { role } = useAuth();

  if (role === ELDERLY_ROLE) return <ElderlyHomeScreen {...props} />;
  if (role === CAREGIVER_ROLE) return <CaregiverHomeScreen {...props} />;
  if (role === ADMIN_ROLE) return <AdminHomeScreen {...props} />;
  return null;
};
