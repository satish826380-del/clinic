/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#10201B',
          light: '#183129',
          dark: '#0A1411'
        },
        gold: {
          DEFAULT: '#C5A46D',
          light: '#E7D2AC',
          dark: '#9A7A47'
        },
        teal: {
          DEFAULT: '#88B7AA',
          light: '#BBD6CB'
        }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Manrope"', 'sans-serif']
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 30s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2.5s ease-in-out infinite alternate',
        'bounce-dot': 'bounce-dot 1.2s infinite'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(197,164,109,0.28)' },
          '100%': { boxShadow: '0 0 40px rgba(197,164,109,0.55)' }
        },
        'bounce-dot': {
          '0%,80%,100%': { transform: 'scale(0.6)', opacity: '0.5' },
          '40%': { transform: 'scale(1)', opacity: '1' }
        }
      }
    }
  },
  plugins: []
}
