/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        linkedin: {
          blue: '#0A66C2',
          'blue-hover': '#004182',
          'blue-light': '#378FE9',
        },
        background: {
          light: '#F3F2EF',
          dark: '#1B1F23',
        },
        card: {
          light: '#FFFFFF',
          dark: '#2D3135',
        },
        neon: {
          blue: '#00D4FF',
          purple: '#7B61FF',
        },
        text: {
          primary: 'rgba(0, 0, 0, 0.9)',
          secondary: 'rgba(0, 0, 0, 0.6)',
          tertiary: 'rgba(0, 0, 0, 0.4)',
          'primary-dark': 'rgba(255, 255, 255, 0.9)',
          'secondary-dark': 'rgba(255, 255, 255, 0.6)',
          'tertiary-dark': 'rgba(255, 255, 255, 0.4)',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        'h1': '32px',
        'h2': '24px',
        'h3': '18px',
        'body': '16px',
        'small': '14px',
        'xs': '12px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      borderRadius: {
        'card': '8px',
        'button': '4px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 12px rgba(0, 0, 0, 0.12)',
        'elevation': '0 0 0 1px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.08)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
      maxWidth: {
        'container': '1128px',
      },
      minHeight: {
        'touch': '48px',
      },
      minWidth: {
        'touch': '48px',
      },
    },
  },
  plugins: [],
}
