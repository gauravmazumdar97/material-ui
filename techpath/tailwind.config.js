/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#9a8bff',
          DEFAULT: '#6c5ce7',
          dark: '#5344c2',
        },
        accent: '#00d1ff',
        surface: '#14162b',
        ink: '#0c0f1a',
        muted: '#8f9bb3',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at top, rgba(143,138,255,0.45), rgba(13,16,34,0.9))',
        'gradient-hero': 'linear-gradient(135deg, #1f1b4c 0%, #272a60 35%, #1c2f70 65%, #0f89c5 100%)',
      },
      boxShadow: {
        glass: '0 20px 45px -25px rgba(31, 41, 55, 0.55)',
        card: '0 25px 50px -12px rgba(15, 23, 42, 0.35)',
      },
      fontFamily: {
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2.5rem',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}

