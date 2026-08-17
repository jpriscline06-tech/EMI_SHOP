import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FAF8F5',
        surface: '#FFFFFF',
        primary: {
          DEFAULT: '#1E5128',
          soft: 'rgba(30, 81, 40, 0.08)',
        },
        accent: '#F4B41A',
        heading: '#0F2212',
        text: '#3D483E',
        muted: '#8A948B',
        danger: '#B3382C',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
        pill: '999px',
        img: '14px',
      },
      boxShadow: {
        soft: '0px 10px 30px rgba(0, 0, 0, 0.05)',
      },
      maxWidth: {
        content: '1200px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      fontSize: {
        'display': '2.5rem',
        'heading-1': '2rem',
        'heading-2': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
