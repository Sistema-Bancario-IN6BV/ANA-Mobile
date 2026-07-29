/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Primary — Emerald Green
        lamplight:        '#10b981',
        'lamplight-dim':  '#6ffbbe',
        'lamplight-700':  '#006c49',

        // Secondary — Navy Blue
        dusk:             '#1e3a8a',
        'dusk-600':       '#264191',
        'dusk-700':       '#1d3989',

        // Surfaces
        parchment:        '#f9f9ff',
        'parchment-dim':  '#e7eefe',

        // Status tiers
        sage:             '#4059aa',
        'sage-dim':       '#dce1ff',
        clay:             '#795900',
        'clay-dim':       '#ffdf9f',
        ember:            '#ba1a1a',
        'ember-dim':      '#ffdad6',

        // Text
        ink:              '#151c27',
        'ink-soft':       '#3c4a42',
        border:           '#bbcabf',

        // MD3 aliases (Stitch-aligned)
        'md-primary':                  '#006c49',
        'md-primary-container':        '#10b981',
        'md-on-primary':               '#ffffff',
        'md-on-primary-container':     '#00422b',
        'md-secondary':                '#4059aa',
        'md-secondary-container':      '#dce1ff',
        'md-on-secondary':             '#ffffff',
        'md-tertiary':                 '#795900',
        'md-tertiary-container':       '#ce9a00',
        'md-surface':                  '#f9f9ff',
        'md-surface-container-lowest': '#ffffff',
        'md-surface-container-low':    '#f0f3ff',
        'md-surface-container-high':   '#e2e8f8',
        'md-surface-dim':              '#d3daea',
        'md-on-surface':               '#151c27',
        'md-on-surface-variant':       '#3c4a42',
        'md-outline':                  '#6c7a71',
        'md-outline-variant':          '#bbcabf',
      },
      fontFamily: {
        display:      ['Manrope_700Bold'],
        body:         ['Manrope_400Regular'],
        bodyMedium:   ['Manrope_500Medium'],
        bodySemiBold: ['Manrope_600SemiBold'],
        bodyBold:     ['Manrope_700Bold'],
        mono:         ['Manrope_600SemiBold'],
      },
      borderRadius: {
        sm:   '8px',
        xl:   '12px',
        '2xl':'16px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
