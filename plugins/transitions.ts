export default defineNuxtPlugin((nuxtApp) => {
	nuxtApp.vueApp.directive('fade', {
		mounted(el, binding) {
			el.style.opacity = '0';
			el.style.transition = `opacity ${binding.value || 300}ms ease-in-out`;
			
			requestAnimationFrame(() => {
				el.style.opacity = '1';
			});
		},
		beforeUnmount(el) {
			el.style.opacity = '0';
		}
	});
});
