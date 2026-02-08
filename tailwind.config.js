/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#001540',
                    light: '#0a2a66',
                },
                yellow: {
                    DEFAULT: '#FFD700',
                },
                primary: {
                    DEFAULT: '#FFD700', // Electric Yellow
                    dark: '#E5C100',
                    light: '#FFE44D',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
