/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'green-primary': '#7a9b76',
        'green-light': '#8fb88f',
        'green-dark': '#6b8e6b',
        'green-sprout': '#95c989',
        'brown-soil': '#8b6f47',
        'brown-earth': '#a0845c',
        'blue-sky': '#7db4d3',
        'blue-rain': '#9ac8e3',
        'beige-sand': '#e8dcc6',
        'off-white': '#faf8f3',
        'warm-cream': '#f5f1e8',
      },
      fontFamily: {
        'nunito': ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(107, 142, 107, 0.15)',
        'lift': '0 8px 30px rgba(107, 142, 107, 0.25)',
        'glow': '0 0 30px rgba(149, 201, 137, 0.4)',
      },
      animation: {
        'float': 'float 15s infinite ease-in-out',
        'drop': 'drop 12s infinite ease-in-out',
        'wiggle': 'wiggle 3s infinite ease-in-out',
        'grow': 'grow 2s infinite ease-in-out',
        'fadeInUp': 'fadeInUp 0.8s ease-out',
        'scaleIn': 'scaleIn 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(10deg)' },
        },
        drop: {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '10%': { opacity: '0.15' },
          '90%': { opacity: '0.15' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-5deg)' },
          '75%': { transform: 'rotate(5deg)' },
        },
        grow: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

