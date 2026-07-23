/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#07090e',
          900: '#0d1117',
          850: '#131924',
          800: '#1a2332',
          700: '#253347',
          600: '#33445e',
        },
        neon: {
          cyan: '#00f2fe',
          purple: '#7928ca',
          pink: '#ff0080',
          emerald: '#10b981',
          amber: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(circle at 50% 0%, rgba(121, 40, 202, 0.15) 0%, rgba(7, 9, 14, 0) 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(26, 35, 50, 0.6) 0%, rgba(13, 17, 23, 0.8) 100%)',
      },
      boxShadow: {
        'neon-glow': '0 0 25px -5px rgba(0, 242, 254, 0.25)',
        'pink-glow': '0 0 25px -5px rgba(255, 0, 128, 0.25)',
        'purple-glow': '0 0 30px -5px rgba(121, 40, 202, 0.3)',
      }
    },
  },
  plugins: [],
};
