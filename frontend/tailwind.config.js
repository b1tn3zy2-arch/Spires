/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FD9D00',
        'secondary-dark': '#003E60',
        dark: '#333333',
        'gray-text': '#99A3AA',
        'light-bg': '#EBEFF2',
        'card-bg': '#DCEDFF',
        placeholder: '#E4E7EA',
        white: '#FFFFFF',
        success: '#4CAF50',
        error: '#E53E3E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Bebas Neue Cyrillic', 'sans-serif'],
      },
      maxWidth: {
        container: '1660px',
      },
    },
  },
  plugins: [],
}
