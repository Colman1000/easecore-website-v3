export const useScrollAnimation = () => {
	const isVisible = ref(false);
	const elementRef = ref<HTMLElement | null>(null);
	
	onMounted(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				isVisible.value = entry.isIntersecting;
			},
			{
				threshold: 0.1
			}
		);
		
		if (elementRef.value) {
			observer.observe(elementRef.value);
		}
	});
	
	return {
		isVisible,
		elementRef
	};
};