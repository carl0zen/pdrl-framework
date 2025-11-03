/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pdrl-blue': '#3B82F6',
        'pdrl-purple': '#9333EA',
        'pdrl-green': '#10B981',
        'pdrl-orange': '#F97316',
      },
    },
  },
  plugins: [],
}
