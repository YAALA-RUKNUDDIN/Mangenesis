/**
 * MANGENESIS Design Tokens (v2.5 Mineral Editorial Architecture)
 * Palette anchored in Central Indian Manganese Geology:
 * - Pyrolusite Obsidian (#0B0A09) & Basalt Carbon (#12110F)
 * - Braunite Ochre (#D48A29, oklch(0.70 0.14 70)) primary mineral accent
 * - Survey Steel (#5B8BA3, oklch(0.62 0.07 228)) orbital telemetry accent
 * - Verdigris Patina (#4B9B74) & Oxide Vermilion (#D05340) functional states
 */

export const TOKENS = {
  colors: {
    bg: {
      base: '#0B0A09',
      surface: '#12110F',
      card: '#181613',
      cardElevated: '#201D19',
      overlay: 'rgba(11, 10, 9, 0.88)',
      input: '#151310',
    },
    border: {
      subtle: '#26231F',
      default: '#332E28',
      strong: '#474038',
      focus: '#D48A29',
    },
    text: {
      primary: '#F2EDE4',
      secondary: '#A8A095',
      muted: '#787166',
      inverse: '#0B0A09',
    },
    mineral: {
      DEFAULT: '#D48A29',
      hover: '#E09A3D',
      subtle: 'rgba(212, 138, 41, 0.12)',
      border: 'rgba(212, 138, 41, 0.32)',
      text: '#E6A852',
    },
    intelligence: {
      DEFAULT: '#5B8BA3',
      hover: '#73A4BC',
      subtle: 'rgba(91, 139, 163, 0.12)',
      border: 'rgba(91, 139, 163, 0.32)',
      text: '#89B8CE',
    },
    status: {
      healthy: '#4B9B74',
      healthyBg: 'rgba(75, 155, 116, 0.12)',
      healthyBorder: 'rgba(75, 155, 116, 0.28)',
      warning: '#D48A29',
      warningBg: 'rgba(212, 138, 41, 0.12)',
      warningBorder: 'rgba(212, 138, 41, 0.28)',
      critical: '#D05340',
      criticalBg: 'rgba(208, 83, 64, 0.12)',
      criticalBorder: 'rgba(208, 83, 64, 0.28)',
      neutral: '#787166',
      neutralBg: 'rgba(120, 113, 102, 0.12)',
      neutralBorder: 'rgba(120, 113, 102, 0.28)',
    },
    unfc: {
      measured: '#4B9B74',    // UNFC 111 (Proved / High confidence)
      indicated: '#D48A29',   // UNFC 122 (Probable / Moderate confidence)
      inferred: '#787166',    // UNFC 333 (Inferred)
      exploration: '#C7A97C', // Reconnaissance / Raw Sand (no violet)
    },
  },
  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
    16: '64px',
    20: '80px',
    24: '96px',
  },
  radius: {
    control: '6px',
    card: '10px',
    surface: '12px',
    full: '9999px',
  },
};
