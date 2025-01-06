export const useLoadingState = () => {
	const loading = ref(false);
	const error = ref<string | null>(null);
	
	const startLoading = () => {
		loading.value = true;
		error.value = null;
	};
	
	const stopLoading = () => {
		loading.value = false;
	};
	
	const setError = (message: string) => {
		error.value = message;
		loading.value = false;
	};
	
	return {
		loading,
		error,
		startLoading,
		stopLoading,
		setError
	};
};
