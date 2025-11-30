import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // This covers standard Next.js structures
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // This covers if you are NOT using a 'src' folder (common in newer setups)
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bloomberg/Terminal Palette
        'bg-dark': '#0B0E11',
        'bg-panel': '#151A21',
        'bg-terminal': '#0D1117',
        'border-dim': '#2D333B',
        'border-card': '#30363D',
        'text-main': '#E6EDF3',
        'text-muted': '#8B949E',
        'trade-up': '#00E396',
        'trade-down': '#FF4560',
        'brand-primus': '#00D4FF',
        'brand-sol': '#9945FF',
      },
      fontFamily: {
        inter: ['var(--font-inter)'],
        jetbrains: ['var(--font-jetbrains)'],
      },
    },
  },
  plugins: [],
};
export default config;
