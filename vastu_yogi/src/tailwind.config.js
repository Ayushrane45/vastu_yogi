/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Creamy off-white background color, like the walls in the design
        'vastu-cream': '#F8F5EE', 
        // Deep, rich green for main accents and branding
        'vastu-green': '#38761D', 
        // Darker green for hover states and heavy text
        'vastu-dark-green': '#274e13', 
        // Gold/Saffron accent for the main CTA buttons (like the Hero CTAs)
        'vastu-gold': '#DAA520', 
        // Dark gray/brown for the footer
        'vastu-footer': '#3D3C3A', 
      },
      fontFamily: {
        // Use a clean, elegant sans-serif
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        // A subtle shadow for the cards and navigation bar
        'vastu-subtle': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}