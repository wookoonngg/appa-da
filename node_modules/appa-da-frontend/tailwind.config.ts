import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 심해(Deep Sea) 팔레트 — 항해/해운 아이덴티티
        abyss: {
          950: '#050d1a',
          900: '#0a1830',
          800: '#0f2340',
          700: '#163155',
          600: '#1e4370',
        },
        brass: {
          400: '#e3b873',
          500: '#c99a4f',
          600: '#a97d38',
        },
        signal: {
          teal: '#2dd4bf',
          amber: '#e3b873',
          coral: '#f2745a',
        },
        mist: {
          100: '#eef2f6',
          200: '#dbe3ec',
          300: '#aebccb',
        },
      },
      fontFamily: {
        display: ['"Pretendard"', 'Pretendard', 'Pretendard'],
        body: ['"Pretendard"', 'Pretendard', 'Pretendard'],
        mono: ['"Pretendard"', 'Pretendard', 'SFMono-Regular', 'monospace'],
      },  
      backgroundImage: {
        'chart-lines':
          'linear-gradient(rgba(226,184,115,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(226,184,115,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        chart: '28px 28px',
      },
      boxShadow: {
        block: '0 0 0 1px rgba(226,184,115,0.15), 0 12px 30px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        pulseLink: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        pulseLink: 'pulseLink 2.4s ease-in-out infinite',
        rise: 'rise 0.4s ease-out both',
      },
    },
  },
  plugins: [],
} satisfies Config;
