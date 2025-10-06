/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'cyber': ['Orbitron', 'monospace'],
        'mono': ['Fira Code', 'monospace'],
      },
      colors: {
        cyber: {
          blue: '#00f5ff',
          purple: '#bf00ff',
          pink: '#ff0080',
          green: '#00ff41',
          orange: '#ff8c00',
        },
        neon: {
          blue: '#0ff',
          purple: '#c0f',
          pink: '#f0a',
          green: '#0f4',
          orange: '#fa0',
        }
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'glow-light': 'glow-light 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flicker': 'flicker 0.15s infinite linear',
        'grid-move': 'grid-move 20s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': {
            textShadow: '0 0 3px #00f5ff, 0 0 6px #00f5ff, 0 0 9px #00f5ff, 0 0 12px #00f5ff',
            boxShadow: '0 0 3px #00f5ff, 0 0 6px #00f5ff, 0 0 9px #00f5ff'
          },
          '100%': {
            textShadow: '0 0 5px #00f5ff, 0 0 10px #00f5ff, 0 0 15px #00f5ff, 0 0 18px #00f5ff',
            boxShadow: '0 0 5px #00f5ff, 0 0 10px #00f5ff, 0 0 15px #00f5ff'
          }
        },
        'glow-light': {
          '0%': {
            textShadow: '0 0 2px rgba(0, 0, 0, 0.4), 0 0 4px rgba(0, 0, 0, 0.3), 0 0 6px rgba(0, 0, 0, 0.2)',
            boxShadow: '0 0 3px rgba(0, 0, 0, 0.2), 0 0 6px rgba(0, 0, 0, 0.1)'
          },
          '100%': {
            textShadow: '0 0 4px rgba(0, 0, 0, 0.5), 0 0 8px rgba(0, 0, 0, 0.4), 0 0 12px rgba(0, 0, 0, 0.3)',
            boxShadow: '0 0 5px rgba(0, 0, 0, 0.3), 0 0 10px rgba(0, 0, 0, 0.2)'
          }
        },
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': {
            opacity: '0.99',
          },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': {
            opacity: '0.4',
          }
        },
        'grid-move': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100px)' }
        }
      },
      backgroundImage: {
        'cyber-grid': `
          linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'grid': '50px 50px',
      }
    },
  },
  plugins: [],
}
