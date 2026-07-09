/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0A1F44',
        primary: '#1565C0',
        cyan: '#00AEEF',
        green: '#22C55E',
        orange: '#F59E0B',
        accent: '#6474BB',
        surface: '#F1F5F9',
      },
      fontFamily: {
        sans: ['Pretendard', 'Noto Sans KR', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px 0 rgba(10, 31, 68, 0.06)',
        'card-hover': '0 8px 24px 0 rgba(10, 31, 68, 0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(120deg, #0A1F44 0%, #103a6b 55%, #0d5f8f 100%)',
      },
    },
  },
  plugins: [],
};
