// middleware/loading.global.ts
export default defineNuxtRouteMiddleware((to, from) => {
	const loading = useState('loading', () => true);
	
	if (import.meta.client) {
		setTimeout(() => {
			loading.value = false;
		}, 500);
	}
});