/** @type {import('tailwindcss').Config} */
const brandScale = {
  50: '#EAF7F0',
  100: '#EAF7F0',
  200: '#CDE8D7',
  300: '#8BE23F',
  400: '#16B83B',
  500: '#16B83B',
  600: '#16B83B',
  700: '#087B43',
  800: '#0B292D',
  900: '#06383B',
  950: '#06383B',
};

const neutralScale = {
  50: '#FFFFFF',
  100: '#EAF7F0',
  200: '#CDE8D7',
  300: '#CDE8D7',
  400: '#52686A',
  500: '#52686A',
  600: '#52686A',
  700: '#0B292D',
  800: '#0B292D',
  900: '#06383B',
  950: '#06383B',
};

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: { ...brandScale, teal: '#06383B', green: '#16B83B', lime: '#8BE23F', mint: '#EAF7F0', text: '#0B292D', muted: '#52686A', border: '#CDE8D7' },
        ocean: brandScale,
        biolum: { DEFAULT: '#16B83B', light: '#8BE23F', glow: 'rgba(22, 184, 59, 0.35)' },
        accent: { cyan: '#16B83B', emerald: '#16B83B', violet: '#087B43', amber: '#8BE23F', rose: '#087B43' },
        dark: { bg: '#06383B', surface: '#06383B', card: '#0B292D', border: '#0B292D', subtle: '#52686A' },
        teal: brandScale,
        emerald: brandScale,
        green: brandScale,
        lime: brandScale,
        cyan: brandScale,
        sky: brandScale,
        blue: brandScale,
        indigo: brandScale,
        violet: brandScale,
        purple: brandScale,
        pink: brandScale,
        rose: brandScale,
        orange: brandScale,
        amber: brandScale,
        yellow: brandScale,
        red: brandScale,
        slate: neutralScale,
        gray: neutralScale,
        zinc: neutralScale,
        neutral: neutralScale,
        stone: neutralScale,
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Poppins', 'sans-serif'],
        heading: ['Montserrat', 'Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(22, 184, 59, 0.18), rgba(255, 255, 255, 0))',
        'card-glow': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
        'brand-gradient': 'linear-gradient(110deg, #06383B 0%, #087B43 55%, #16B83B 100%)',
        'brand-highlight': 'linear-gradient(110deg, #16B83B 0%, #8BE23F 100%)',
        'brand-light': 'linear-gradient(110deg, #FFFFFF 0%, #EAF7F0 100%)',
        'brand-dark': 'linear-gradient(135deg, #06383B 0%, #0B292D 100%)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 2s infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'marquee': 'marquee 25s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
