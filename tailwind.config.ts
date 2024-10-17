/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/views/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        brockmann: ['"BrockmannMedium"', "sans-serif"],
        aspekta: ['"Aspekta"', "sans-serif"],
      },
      colors: {
        primary: "#FABF82",
        secondary: "#030405",
        accent: "#7DD8FF",
        sky: "#14559B",
        black: "#000000",
        dark: "#333A42",
        grey: "#C1C5C7",
        clearChain: {
          primary: "#009626",
          secondary: "#00b536",
        },
        repairQuote: {
          primary: "#2072d1",
          secondary: "#7DD8FF",
        },
        vhBrother: {
          primary: "#F77C1C",
          secondary: "#FAB077",
        },
        autoRent: {
          primary: "#7367F0",
          secondary: "#9E94F0",
        },
        publicNext: {
          primary: "#1DBA9D",
          secondary: "#1DBA9D",
        },
        billSaathi: {
          primary: "#0280FF",
          secondary: "#52A8FF",
        },
      },
      fontSize: {
        base: ["16px", "24px"],
        sm: ["18px"],
        lg: ["20px"],
        xl: ["68px", "80px"],
        xXl: ["92px", "95px"],
      },
      spacing: {
        4: "1rem",
        8: "2rem",
      },
      fontWeight: {
        thin: "100",
        hairline: "100",
        extralight: "200",
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        "extra-bold": "800",
        black: "900",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { transform: "translateX(0px)" },
          "100%": { transform: "translateX(5px)" },
        },
        bounce: {
          "0%, 100%": { transform: "translateY(-20px)" },
          "50%": { transform: "translateY(0)" },
        },
        rotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.05)", opacity: "0.8" },
        },
        zoomIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        fadeIn: "fadeIn 1s ease-out forwards",
        slideIn: "slideIn 0.3s ease-in forwards",
        bounce: "bounce 1s infinite",
        rotate: "rotate 2s linear infinite",
        pulse: "pulse 1.5s ease-in-out infinite",
        zoomIn: "zoomIn 1s ease-out forwards",
        rainbow: "rainbow 3s linear infinite",
        slowPulse: "pulse 3s ease-in-out infinite"
      },
      rainbow: {
        "0%": { color: "#FF0000" },
        "16.6%": { color: "#FF7F00" },
        "33.3%": { color: "#FFFF00" },
        "50%": { color: "#00FF00" },
        "66.6%": { color: "#0000FF" },
        "83.3%": { color: "#4B0082" },
        "100%": { color: "#8B00FF" },
      },
      screens: {
        sm: "640px", // Small screens
        md: "769px", // Medium screens (tablets)
        lg: "1024px", // Large screens (desktops)
        xl: "1280px", // Extra large screens
        "2xl": "1536px", // 2x Extra large screens
      },
      backgroundImage: {
        "custom-gradient":
          "linear-gradient(180deg, #19B99A -53.65%, rgba(182, 175, 245, 0) 100%)",
      },
    },
  },
  plugins: [],
};
