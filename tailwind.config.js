/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B9D',
        secondary: '#4ECDC4',
        background: '#FFF9F0',
        card: '#FFFFFF',
        sightseeing: '#3B82F6',
        food: '#F59E0B',
        stay: '#8B5CF6',
        transport: '#10B981',
        other: '#6B7280',
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

// Made with Bob
