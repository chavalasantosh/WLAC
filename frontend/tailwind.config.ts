import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        background: '#09090b',
        surface: '#18181b',
        surface2: '#1c1c1f',
        border: '#27272a',
        border2: '#3f3f46',
        text: '#fafafa',
        text2: '#a1a1aa',
        text3: '#71717a',
        text4: '#52525b',
        accent: '#3b82f6',
        safe: '#34d399',
        vulnerable: '#fbbf24',
        endangered: '#fb923c',
        critical: '#f87171',
        scriptPurple: '#a78bfa',
      },
      maxWidth: {
        content: '1440px',
      },
      width: {
        sidebar: '240px',
      },
      backdropBlur: {
        nav: '12px',
      },
    },
  },
  plugins: [],
};

export default config;
