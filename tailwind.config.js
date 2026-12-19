/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['selector', '[data-theme="dark"]'],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                accent: {
                    DEFAULT: '#FF5A1F',
                    dark: '#E2470F',
                    soft: 'rgb(var(--accent-soft) / <alpha-value>)',
                },
                ink: 'rgb(var(--ink) / <alpha-value>)',
                paper: 'rgb(var(--paper) / <alpha-value>)',
                surface: 'rgb(var(--surface) / <alpha-value>)',
                muted: 'rgb(var(--muted) / <alpha-value>)',
                line: 'rgb(var(--line) / <alpha-value>)',
                night: '#0B0B0F',
                cream: '#F7F4EF',
            },
            fontFamily: {
                display: ['"Archivo Black"', 'Outfit', 'system-ui', 'sans-serif'],
                heading: ['Outfit', 'system-ui', 'sans-serif'],
                main: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            boxShadow: {
                hard: '6px 6px 0 0 rgb(var(--shadow) / 1)',
                'hard-sm': '3px 3px 0 0 rgb(var(--shadow) / 1)',
                'hard-lg': '9px 9px 0 0 rgb(var(--shadow) / 1)',
                'hard-accent': '6px 6px 0 0 #FF5A1F',
                'hard-cream': '6px 6px 0 0 #F7F4EF',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            animation: {
                float: 'float 5s ease-in-out infinite',
            },
        },
    },
    plugins: [],
};
