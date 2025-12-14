// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devtools: {enabled: true},
	
	plugins: [
		{src: "@/plugins/aos.client", mode: "client"},
		{src: "@/plugins/transitions", mode: "client"},
	],
	
	modules: [
		'@nuxtjs/tailwindcss',
		'@vueuse/nuxt',
		'@nuxtjs/robots',
		'nuxt-lucide-icons',
		'nuxt-aos',
	],
	
	app: {
		head: {
			htmlAttrs: {
				lang: 'en'
			},
			link: [
				{rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'}
			],
		}
	},
	
	css: [
		'~/assets/css/main.css'
	],
	
	aos: {
		duration: 800,
		easing: 'ease-out',
		once: true
	},
	
	typescript: {
		strict: true
	},
	
	runtimeConfig: {
		// Keys within public, will be also exposed to the client-side
		public: {
			emailService: '',
			emailTemplate: '',
			emailLetterTemplate: '',
			emailKey: '',
			recaptchaSiteKey: '6LcjVSosAAAAANh016EYdzOruw6w7Z21wODqiOlK'
		}
	},
	
	compatibilityDate: '2025-12-14'
});