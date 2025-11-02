module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdfd',
          100: '#ccf7f9',
          200: '#99eff3',
          300: '#66e7ed',
          400: '#52ebfa',
          500: '#52ebfa',
          600: '#42d4e8',
          700: '#32bdd6',
          800: '#22a6c4',
          900: '#128fb2',
        },
        accent: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a82bcd',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        },
        tsukuba: {
          blue: '#52ebfa',
          purple: '#a82bcd',
        }
      },
    },
  },
  plugins: [],
}
