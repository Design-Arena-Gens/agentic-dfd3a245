import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'hospital-blue': '#0066cc',
        'alert-red': '#dc2626',
        'warning-yellow': '#fbbf24',
        'safe-green': '#10b981',
      },
    },
  },
  plugins: [],
}
export default config
