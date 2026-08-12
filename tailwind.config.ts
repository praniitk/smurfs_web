import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        console: {
          bg: '#0B0D0E',
          surface: '#14171A',
          surface2: '#1B1F22',
          hairline: '#2A2E31',
          text: '#E7E4DC',
          dim: '#8B9096',
          amber: '#F2B705',
          green: '#3DDC97'
        }
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace']
      },
      letterSpacing: {
        widest2: '0.28em'
      }
    }
  },
  plugins: []
};

export default config;
