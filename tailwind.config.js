/** @type {import('tailwindcss').Config} */
export default {
	content: [
		"./index.html",
		"./src/**/*.{js,ts,jsx,tsx}",
	],
	theme: {
		extend: {
			fontFamily: {
				sporty: ['SportyPro', 'sans-serif'], // --font3
				rajdhani: ['Rajdhani', 'sans-serif'], // --second-family
				chakra: ['ChakraPetch', 'sans-serif'], // --second-family
				exo: ['Exo', 'sans-serif'], // --third-family
			},
			fontSize: {
				sm: '14px',
				base: '16px',
				lg: '20px',
				xl: '24px',
				header: '36px',
			},
			colors: {
				green: {
					DEFAULT: '#c3ff00',
				},
				gray: {
					200: '#e5e9ec',
					400: '#8f9da2',
					light: '#ebebeb',
				},
				bg: {
					main: '#080a0b;',
					badge: 'rgba(143, 157, 162, 0.29)',
					divider: '#2d353b',
				}
			},
		},
	},
	plugins: [],
}