import { colors } from '../../../shared/constants/theme';

export const bpTone = (systolic, diastolic) => {
  if (systolic >= 180 || diastolic >= 120) return { label: 'Crisis', color: colors.ember };
  if (systolic >= 140 || diastolic >= 90) return { label: 'Alta', color: colors.clay };
  if (systolic >= 120 || diastolic >= 80) return { label: 'Elevada', color: colors.lamplight };
  if (systolic < 90 || diastolic < 60) return { label: 'Baja', color: colors.clay };
  return { label: 'Normal', color: colors.sage };
};
