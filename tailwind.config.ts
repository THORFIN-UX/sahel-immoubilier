import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1A237E", // Deep Indigo Blue
                secondary: "#D32F2F", // Vibrant Red
                accent: "#F5F5DC", // Sand Beige
                neutral: {
                    DEFAULT: "#FFFFFF",
                    dark: "#37474F", // Dark Slate Grey
                }
            },
            fontFamily: {
                poppins: ["var(--font-poppins)", "sans-serif"],
                inter: ["var(--font-inter)", "sans-serif"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
