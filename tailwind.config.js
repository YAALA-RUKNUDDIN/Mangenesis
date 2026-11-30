/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm Mineral Obsidian / Pyrolusite / Basalt Scale (Zero Purple, Zero Neon)
        slate: {
          950: '#0B0A09', // pyrolusite obsidian
          900: '#12110F', // basalt carbon
          850: '#181613', // interactive surface
          800: '#26231F', // hairline border
          750: '#332E28', // active border
          700: '#474038', // muted surface
          600: '#645D53', // subtle icon
          500: '#7D756A', // muted copy
          400: '#A8A095', // secondary readable ink
          300: '#CBC4B8', // body copy
          200: '#E2DCD2', // high-contrast light ink
          100: '#ECE7DF', // warm off-white
          50:  '#F2EDE4', // bone primary ink
        },
        zinc: {
          950: '#0B0A09',
          900: '#12110F',
          850: '#181613',
          800: '#26231F',
          750: '#332E28',
          700: '#474038',
          600: '#645D53',
          500: '#7D756A',
          400: '#A8A095',
          300: '#CBC4B8',
          200: '#E2DCD2',
          100: '#ECE7DF',
          50:  '#F2EDE4',
        },
        // Remapped Mineral Ochre (Amber family)
        amber: {
          50:  '#FBF6EC',
          100: '#F5E7CE',
          200: '#ECCF9D',
          300: '#E6A852',
          400: '#D48A29',
          500: '#BF781D',
          600: '#9B5E14',
          700: '#77460F',
          800: '#55320C',
          900: '#372009',
          950: '#211305',
        },
        // Remapped Survey Steel (Sky family — muted mineral blue, no electric cyan)
        sky: {
          50:  '#F1F6F8',
          100: '#DDE9EE',
          200: '#BAD3DE',
          300: '#89B8CE',
          400: '#6A9DB5',
          500: '#5B8BA3',
          600: '#477085',
          700: '#37586A',
          800: '#2A4352',
          900: '#1F313D',
          950: '#131E26',
        },
        // Remapped Verdigris Patina (Emerald family — earthy mineral green)
        emerald: {
          50:  '#EEF7F2',
          100: '#D4EBDF',
          200: '#A9D6BF',
          300: '#78BA99',
          400: '#54A37C',
          500: '#4B9B74',
          600: '#3A7C5B',
          700: '#2D6147',
          800: '#224936',
          900: '#183427',
          950: '#0E2017',
        },
        // Remapped Oxide Vermilion (Red/Rose family)
        red: {
          50:  '#FCF2F0',
          100: '#F8DFDA',
          200: '#F0BFB6',
          300: '#E39183',
          400: '#D86A58',
          500: '#D05340',
          600: '#B03D2C',
          700: '#8D2F22',
          800: '#6E251B',
          900: '#521D16',
          950: '#32100C',
        },
        // Mineral Sand & Clay Accents
        sand: {
          50:  '#FAF8F5',
          100: '#F2EDE4',
          200: '#E5DCCD',
          300: '#D4C5AF',
          400: '#C7A97C',
          500: '#B19264',
          600: '#8F734B',
          700: '#6E5739',
          800: '#4E3E29',
          900: '#33281A',
          950: '#1C160E',
        },
        brand: {
          ochre: '#D48A29',
          steel: '#5B8BA3',
          patina: '#4B9B74',
          vermilion: '#D05340',
          sand: '#C7A97C',
          bone: '#F2EDE4',
        },
      },
      fontFamily: {
        sans: ['Schibsted Grotesk', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Archivo', 'Schibsted Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace'],
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '6px',
        'md': '8px',
        'lg': '10px',
        'xl': '12px',
        '2xl': '14px',
        '3xl': '16px',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.35)',
        'card': '0 4px 16px -4px rgba(0, 0, 0, 0.45)',
        'card-hover': '0 8px 24px -6px rgba(0, 0, 0, 0.55)',
        'popover': '0 18px 38px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(242, 237, 228, 0.06)',
      },
    },
  },
  plugins: [],
};
