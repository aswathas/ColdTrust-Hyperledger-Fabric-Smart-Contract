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
        apple: {
          blue: '#0071e3',
          'blue-focus': '#0077ed',
          'blue-dark': '#2997ff',
          ink: '#1d1d1f',
          'ink-muted': '#86868b',
          'ink-light': '#6e6e73',
          canvas: '#000000',
          'canvas-parchment': '#f5f5f7',
          'tile-1': '#161617',
          'tile-2': '#1d1d1f',
          'tile-3': '#252527',
          border: 'rgba(255, 255, 255, 0.12)',
          'border-light': 'rgba(0, 0, 0, 0.08)'
        }
      },
      fontFamily: {
        sans: [
          'SF Pro Display',
          'SF Pro Text',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'sans-serif'
        ],
        mono: [
          'SF Mono',
          'ui-monospace',
          'Menlo',
          'Consolas',
          'monospace'
        ]
      },
      letterSpacing: {
        'apple-tight': '-0.025em',
        'apple-tighter': '-0.035em',
        'apple-hero': '-0.04em'
      },
      borderRadius: {
        'apple-sm': '8px',
        'apple-md': '12px',
        'apple-lg': '18px',
        'apple-xl': '24px',
        'apple-pill': '9999px'
      },
      boxShadow: {
        'apple-product': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
        'apple-glow': '0 0 50px -10px rgba(0, 113, 227, 0.3)',
        'apple-glow-red': '0 0 50px -10px rgba(239, 68, 68, 0.3)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}
