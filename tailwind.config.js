/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#f7f8fb',
          soft: '#eef2f8',
          ink: '#0f172a',
          muted: '#475569',
          cyan: '#00d4ff',
          violet: '#6d5efc',
          line: '#d6e1f0'
        }
      },
      boxShadow: {
        glass: '0 10px 40px rgba(15, 23, 42, 0.08)',
        card: '0 8px 24px rgba(15, 23, 42, 0.07)',
        glow: '0 0 0 1px rgba(0, 212, 255, 0.18), 0 16px 30px rgba(0, 212, 255, 0.16)'
      },
      borderRadius: {
        '2.5xl': '1.5rem'
      },
      maxWidth: {
        content: '76rem'
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 10% 10%, rgba(0, 212, 255, 0.22), transparent 42%), radial-gradient(circle at 90% 0%, rgba(109, 94, 252, 0.16), transparent 42%)'
      }
    }
  },
  plugins: []
};
