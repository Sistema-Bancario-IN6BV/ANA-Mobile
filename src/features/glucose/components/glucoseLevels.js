import { colors } from '../../../shared/constants/theme';

export const glucoseTone = (value) => {
  if (value < 70) return { label: 'Baja', color: colors.clay };
  if (value <= 140) return { label: 'Normal', color: colors.sage };
  if (value <= 200) return { label: 'Elevada', color: colors.lamplight };
  return { label: 'Alta', color: colors.ember };
};
