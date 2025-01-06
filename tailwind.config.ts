import type { Config } from 'tailwindcss';

export default {
	content: [
		'./components/**/*.{js,vue,ts}',
		'./layouts/**/*.vue',
		'./pages/**/*.vue',
		'./plugins/**/*.{js,ts}',
		'./app.vue'
	],
	theme: {
		extend: {
			colors: {
				primary: '#2563eb',
				secondary: '#3b82f6',
				accent: '#60a5fa',
				dark: '#1e293b',
				light: '#f8fafc'
			},
			transitionTimingFunction: {
				'custom': 'cubic-bezier(0.4, 0, 0.2, 1)'
			},
			screens: {
				'sm': '640px',
				'md': '768px',
				'lg': '1024px',
				'xl': '1280px'
			}
		}
	},
	plugins: []
} satisfies Config;