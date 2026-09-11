/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'md2': '872px'
      },
      fontSize: {
        'title': ['clamp(2rem, 12vw, 9rem)'],
        'heading-1': ['clamp(2rem, 6.5vw, 10rem)'],
        'heading-2': ['clamp(2rem, 8vw, 10rem)'],
        'heading-3': ['clamp(1.75rem, 5vw, 2.75rem)'],
        'special': ['clamp(1.75rem, 4vw, 3.25rem)'],
        'works-title': ['clamp(1.125rem, 2vw, 1.5rem)'],
        'body-1': ['clamp(1rem, 2vw, 1.3rem)'],
        'body-2': ['clamp(0.9375rem, 1.5vw, 1.5rem)'],
        'body-3': '1.1rem',
        'body-4': ['clamp(0.75rem, 3vw, 1rem)'],
      },
      letterSpacing: {
        'headings': '-0.03em'
      },
      fontFamily: {
        'general': ['GeneralSans-Variable', 'sans-serif'],
        'grotesk': ['CabinetGrotesk-Variable', 'sans-serif'],
      },
      colors: {
        // Monochrome / neutral palette, matched to Portfolio-main's editorial theme.
        'transparent': 'transparent',
        'primary-200': '#0E0E0C', // Ink — headings, max contrast
        'primary-300': '#262626',
        'primary-400': '#4D4D4D',
        'secondary-100': '#FAFAF9', // Paper / light chip backgrounds
        'secondary-200': '#8C8C73', // Neutral olive accent (replaces blue)
        'secondary-300': '#4D4D4D', // Readable body text
        'secondary-400': '#666666', // Secondary labels / borders
        'secondary-500': '#8C8C73', // Accent — links, underline, cursor
        'secondary-600': '#70705C', // Accent hover / darker
        'secondary-700': '#5C5C4A', // Accent active
        'accent-400': '#FFFFFF',    // Pure white canvas
        'accent-300': '#FAFAF9',    // Card backgrounds
        'accent-200': '#F2F2F2',    // Subtle section backgrounds
        'accent-100': '#E6E6E6',    // Divider borders
      },
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'scale-in': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.95)'
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)'
          }
        },
        'gradient-flow': {
          '0%': {
            backgroundPosition: '0% 50%',
          },
          '100%': {
            backgroundPosition: '200% 50%',
          },
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'scale-in': 'scale-in 0.5s ease-out forwards',
        'gradient-flow': 'gradient-flow 5s linear infinite',
      }
    }
  },
  plugins: [],
}
