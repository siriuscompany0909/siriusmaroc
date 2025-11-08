module.exports = {
  content: [
    "./page/*.{html,js}",
    "./index.html",
    "./components/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: "#000000", // black - Pure brand confidence, premium positioning
        secondary: "#FFFFFF", // white - Clean canvas, breathing space
        accent: "#1A1A1A", // gray-900 - Subtle depth, hover states
        
        // Background Colors
        background: "#FAFAFA", // gray-50 - Soft contrast, extended reading
        surface: "#F5F5F5", // gray-100 - Card backgrounds, gentle separation
        
        // Text Colors
        "text-primary": "#000000", // black - Maximum readability, strong hierarchy
        "text-secondary": "#666666", // gray-500 - Supporting information, clear structure
        
        // Status Colors
        success: "#2D5016", // green-800 - Positive actions, completion states
        warning: "#8B4513", // amber-700 - Attention without alarm, stock alerts
        error: "#8B0000", // red-800 - Clear problems, helpful guidance
        
        // Border Colors
        border: "#E5E5E5", // gray-300 - Clean separation lines
        
        // Additional Grays for Hierarchy
        gray: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          300: "#E5E5E5",
          500: "#666666",
          900: "#1A1A1A"
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif']
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700'
      },
      boxShadow: {
        'subtle': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'product': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'elevated': '0 8px 24px rgba(0, 0, 0, 0.1)'
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      transitionDuration: {
        '300': '300ms'
      },
      transitionTimingFunction: {
        'stellar': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      },
      letterSpacing: {
        'tighter': '-0.05em',
        'tight': '-0.025em'
      },
      lineHeight: {
        'relaxed': '1.75',
        'loose': '2'
      }
    },
  },
  plugins: [],
}