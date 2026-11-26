/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        notion: {
          bg: '#fcfbf8',
          'bg-dark': '#191a16',
          sidebar: '#f3f2ec',
          'sidebar-dark': '#22231d',
          text: '#2d2d28',
          'text-dark': '#e6e5df',
          'text-secondary': '#75746c',
          border: '#e5e2d9',
          'border-dark': '#34352c',
          // Sanzo Wada Combination 032: Night Green & Ochraceous Salmon
          blue: '#7e9622',       // Primary accent: Night Green (鶸萌木)
          green: '#687e1b',      // Deep Night Green
          salmon: '#b99174',     // Secondary accent: Ochraceous Salmon (欵冬色)
          red: '#c25949',
          yellow: '#c9a236',
          orange: '#b99174',     // Ochraceous Salmon
          purple: '#7a7365',
          pink: '#b99174',
        },
      },
      fontFamily: {
        sans: [
          'ui-sans-serif', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"',
          'Helvetica', 'Arial', 'sans-serif', '"Apple Color Emoji"',
        ],
      },
    },
  },
  plugins: [],
}
