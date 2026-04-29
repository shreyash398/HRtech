/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--primary)',
          container: 'var(--primary-container)',
          dim: 'var(--primary-dim)',
          fixed: 'var(--primary-fixed)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          container: 'var(--secondary-container)',
          dim: 'var(--secondary-dim)',
          fixed: 'var(--secondary-fixed)',
        },
        tertiary: {
          DEFAULT: 'var(--tertiary)',
          container: 'var(--tertiary-container)',
          dim: 'var(--tertiary-dim)',
          fixed: 'var(--tertiary-fixed)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          variant: 'var(--surface-variant)',
          bright: 'var(--surface-bright)',
          dim: 'var(--surface-dim)',
          container: {
            lowest: 'var(--surface-container-lowest)',
            low: 'var(--surface-container-low)',
            DEFAULT: 'var(--surface-container)',
            high: 'var(--surface-container-high)',
            highest: 'var(--surface-container-highest)',
          }
        },
        outline: {
          DEFAULT: 'var(--outline)',
          variant: 'var(--outline-variant)',
        },
        background: 'var(--background)',
        error: {
          DEFAULT: 'var(--error)',
          container: 'var(--error-container)',
        }
      },
      borderRadius: {
        'DEFAULT': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
        'full': 'var(--radius-full)',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      backdropBlur: {
        'xs': '2px',
        'xl': '12px',
        '2xl': '24px',
      }
    },
  },
  plugins: [],
}
