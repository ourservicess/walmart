/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'walmart-blue': '#0071ce',
                'walmart-yellow': '#ffc220',
                'walmart-dark': '#041f41',
            }
        },
    },
    plugins: [],
}
