/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 80% 50%)',
        accent: 'hsl(170 70% 45%)',
        bg: 'hsl(220 15% 98%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 15% 25%)',
        'text-secondary': 'hsl(220 15% 45%)',
        dark: {
          bg: 'hsl(220 15% 8%)',
          surface: 'hsl(220 15% 12%)',
          'surface-light': 'hsl(220 15% 16%)',
          text: 'hsl(220 15% 85%)',
          'text-secondary': 'hsl(220 15% 65%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'xxl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 15px 40px hsla(0, 0%, 0%, 0.1)',
        'subtle': '0 2px 6px hsla(0, 0%, 0%, 0.04)',
      }
    },
  },
  plugins: [],
}