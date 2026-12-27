export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-orange': '#e87500',
        'brand-navy': '#082d4c'
      },
      boxShadow: { soft: '0 20px 60px rgba(8,45,76,.12)' }
    }
  },
  plugins: []
}
