/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#FF2E2E',
        'brand-blue': '#00E5FF',
        'bg-main': '#0B0B0B',
        'bg-card': '#151515',
        'bg-surface': '#1A1A1A',
      },
      fontFamily: {
        header: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-subtle': 'linear-gradient(to right, #0B0B0B, #151515)',
      }
    },
  },
  plugins: [],
}
