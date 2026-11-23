/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pulaa: {
          darkest: '#140124',
          bg: '#1D0233',
          surface: '#260542',
          card: '#2F0752',
          cardHover: '#3A0A64',
          border: '#450F73',
          borderActive: '#5E189B',
          lime: '#B8F500',
          limeHover: '#c9ff1a',
          limeDark: '#8ec200',
          secondary: '#D4C3EC',
          muted: '#9E88BD'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      }
    },
  },
  plugins: [],
}
