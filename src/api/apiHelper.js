/**
 * Axios 응답에서 data만 추출
 */
// 유틸: ApiResponse 언랩
export const extract = (res) => {
    const payload = res?.data ?? res;
    if (payload && typeof payload.success === 'boolean') {
        if (payload.success) return payload.data;
        throw new Error(payload.message || 'API Error');
    }
    return payload;
};

/**
 * 공통 에러 핸들링
 */
export const handleApiError = (error) => {
    console.error('API 요청 실패:', error);
    if (!error.response) {
        return Promise.reject({
            type: 'NETWORK_ERROR',
            message: '서버와 통신되지 않습니다.',
            raw: error
        });
    }

    const status = error.response.status;
    const data = error.response.data;

    if (status === 404 && data?.error === 'NoResourceFound') {
        return Promise.reject({
            type: 'NO_RESOURCE',
            message: data.message || '리소스를 찾을 수 없습니다.',
            raw: error
        });
    }

    if (status === 400) {
        return Promise.reject({
            type: 'BAD_REQUEST',
            message: data.message || '잘못된 요청입니다.',
            raw: error
        });
    }

    if (status === 401 || status === 403) {
        return Promise.reject({
            type: 'AUTH_ERROR',
            message: '권한 또는 인증 오류입니다.',
            raw: error
        });
    }

    if (status === 500) {
        return Promise.reject({
            type: 'SERVER_ERROR',
            message: data.message || '서버 오류가 발생했습니다.',
            raw: error
        });
    }

    return Promise.reject({
        type: 'UNKNOWN_ERROR',
        message: data?.message || '알 수 없는 오류입니다.',
        raw: error
    });
};
