/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ATLAS — soft dark purple palette
        atlas: {
          void: '#0a0614',       // En koyu arkaplan (uzay boşluğu)
          night: '#120a24',      // Sayfa arkaplanı
          deep: '#1a0f33',       // Yüzey rengi (sidebar)
          dusk: '#2a1a4a',       // Hover yüzey
          twilight: '#3d2466',   // Ara mor
          violet: '#6d4aa3',     // Ana mor (vurgu)
          lavender: '#a78bfa',   // Soft mor (linkler, ikonlar)
          mist: '#c4b5fd',       // İkincil metin
          glow: '#ddd6fe',       // Birincil metin
          star: '#f3e8ff',       // En parlak (başlıklar, vurgu)
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
