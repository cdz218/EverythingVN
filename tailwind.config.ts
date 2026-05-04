/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF5EE',
        cream2: '#F2EBE0',
        cream3: '#E8DDD0',
        red: '#B53427',
        'red-deep': '#8A2418',
        'red-lt': 'rgba(181,52,39,0.08)',
        gold: '#C9861A',
        'gold-lt': '#E8A830',
        'gold-pale': 'rgba(201,134,26,0.1)',
        green: '#1C3D2F',
        'green-lt': '#2D5E47',
        teal: '#2A7A65',
        charcoal: '#2C1810',
        muted: '#7A6558',
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", 'Georgia', 'serif'],
        sans: ["'DM Sans'", 'system-ui', 'sans-serif'],
      },
      animation: {
        blob: 'blob 7s infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': {
            transform: 'translate(0, 0) scale(1)',
          },
          '33%': {
            transform: 'translate(30px, -50px) scale(1.1)',
          },
          '66%': {
            transform: 'translate(-20px, 20px) scale(0.9)',
          },
        },
      },
    },
  },
  plugins: [],
};
