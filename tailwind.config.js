/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        logo: ['"Archivo Black"', 'Archivo', 'sans-serif'],
      },
      colors: {
        brand: { DEFAULT: '#ff3d2e', dark: '#e02a1b', soft: '#fff1ef' },
        ink: '#0e1116',
      },
      keyframes: {
        slideIn: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        pop: { '0%': { transform: 'scale(.9)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        toast: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
      animation: {
        'slide-in': 'slideIn .3s ease both',
        'fade-in': 'fadeIn .25s ease both',
        pop: 'pop .25s ease both',
        toast: 'toast .3s ease both',
      },
    },
  },
  plugins: [],
};
