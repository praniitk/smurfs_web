import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        console: {
          bg: '#FAF5EA',
          surface: '#F3EBD9',
          surface2: '#EADFC4',
          hairline: '#DCCFA9',
          text: '#2B2620',
          dim: '#7A6F5C',
          amber: '#C7811A',
          green: '#2F8F63'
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
