import { ref } from 'vue';

export function useApi(apiFunction, ...args) {
    const data = ref(null);
    const loading = ref(false);
    const error = ref(null);

    const fetchData = async () => {
        loading.value = true;
        error.value = null;
        try {
            const response = await apiFunction(...args);
            data.value = response.data; // JSON 데이터만 추출
        } catch (err) {
            error.value = err;
        } finally {
            loading.value = false;
        }
    };

    return { data, loading, error, fetchData };
}
