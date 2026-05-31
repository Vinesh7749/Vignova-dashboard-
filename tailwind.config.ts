import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        surface: '#111827',
        surface2: '#1f2937',
        surface3: '#273449',
        primary: '#7c3aed',
        accent: '#22d3ee',
        muted: '#9ca3af',
        danger: '#fb7185',
        success: '#34d399',
        warning: '#fbbf24'
      },
      boxShadow: {
        soft: '0 20px 70px rgba(15, 23, 42, 0.25)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
