module.exports = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
  ],
  darkMode: 'class', // We'll control via class on html
  theme: {
    extend: {
      colors: {
        'neo-bg': '#ffec00',
        'neo-fg': '#000',
        'neo-accent': '#ff00ff',
        'neo-card': '#fff',
        'neo-card-dark': '#1a1a1a',
      },
      borderWidth: {
        '4': '4px',
      },
      boxShadow: {
        'neo': '8px 8px 0 #000',
        'neo-hover': '12px 12px 0 #000',
      },
      fontFamily: {
        'syne': ['Syne', 'sans-serif'],
        'mono': ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};