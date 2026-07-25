// ANA design tokens — "Vitality Systems".
// Identity: Emerald (primary/action) + Navy (authority/trust).

export const colors = {
  // Primary — Emerald Green
  primary: '#10b981',
  primaryLight: '#6ffbbe',
  primaryDark: '#006c49',

  // Secondary — Navy Blue
  navy: '#1e3a8a',
  navy600: '#264191',
  navy700: '#1d3989',

  // Surfaces
  surface: '#f9f9ff',
  surfaceContainer: '#e7eefe',

  // MD3 aliases (Stitch-aligned)
  md: {
    primary: '#006c49',
    primaryContainer: '#10b981',
    onPrimary: '#ffffff',
    onPrimaryContainer: '#00422b',
    secondary: '#4059aa',
    secondaryContainer: '#dce1ff',
    onSecondary: '#ffffff',
    tertiary: '#795900',
    tertiaryContainer: '#ce9a00',
    onTertiary: '#ffffff',
    background: '#f9f9ff',
    surfaceContainerLowest: '#ffffff',
    surfaceContainerLow: '#f0f3ff',
    surfaceContainerHigh: '#e2e8f8',
    surfaceDim: '#d3daea',
    onSurface: '#151c27',
    onSurfaceVariant: '#3c4a42',
    outline: '#6c7a71',
    outlineVariant: '#bbcabf',
    inverseOnSurface: '#ebf1ff',
  },

  // Status tiers (DESIGN.md: blue=low, amber=medium, red=high/critical)
  info: '#4059aa',
  infoDim: '#dce1ff',
  warning: '#795900',
  warningDim: '#ffdf9f',
  danger: '#ba1a1a',
  dangerDim: '#ffdad6',

  // Text
  onSurface: '#151c27',
  onSurfaceVariant: '#3c4a42',

  // Utility
  white: '#ffffff',
  outline: '#bbcabf',
  outlineVariant: '#6c7a71',

  // Legacy aliases kept for backward compat in existing screens
  dusk: '#1e3a8a',
  dusk600: '#264191',
  dusk700: '#1d3989',
  parchment: '#f9f9ff',
  parchmentDim: '#e7eefe',
  lamplight: '#10b981',
  lamplightDim: '#6ffbbe',
  lamplight700: '#006c49',
  sage: '#4059aa',
  sageDim: '#dce1ff',
  clay: '#795900',
  clayDim: '#ffdf9f',
  ember: '#ba1a1a',
  emberDim: '#ffdad6',
  ink: '#151c27',
  inkSoft: '#3c4a42',
  border: '#bbcabf',
};

export const risk = {
  bajo: colors.info,
  medio: colors.warning,
  alto: '#e07000',
  critico: colors.danger,
};

export const fonts = {
  display: 'Manrope_700Bold',
  body: 'Manrope_400Regular',
  bodyMedium: 'Manrope_500Medium',
  bodySemiBold: 'Manrope_600SemiBold',
  bodyBold: 'Manrope_700Bold',
  mono: 'Manrope_600SemiBold',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 9999,
};

export const shadow = {
  soft: {
    shadowColor: '#151c27',
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  lifted: {
    shadowColor: '#151c27',
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
};
