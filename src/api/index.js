import axios from 'axios';
import { extract, handleApiError } from './apiHelper';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_SITE_ID = import.meta.env.VITE_SITE_ID;
const getLang = localStorage.getItem('site-locale');

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: false, // CSRF 쿠키 처리용 true 사용, false 미 사용
    headers: {
        'Content-Type': 'application/json', // Common header for JSON requests
        Authorization: 'Bearer YOUR_DEFAULT_ACCESS_TOKEN', // Example Authorization header
        'X-Custom-Header': 'CustomValue' // Another custom header
    }
});

// CSRF 토큰 사용시 저장 변수
let csrfToken = null;

// Axios 요청 인터셉터 공통 처리 필요시 사용
// ✅ 요청 인터셉터 (optional)
api.interceptors.request.use(
    (config) => {
        // 토큰, 공통 헤더 추가 등 가능
        // const token = localStorage.getItem('accessToken');
        // if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);

// ✅ 응답 인터셉터 (자동 extract + 공통 에러 처리)
api.interceptors.response.use(extract, handleApiError);

export default api;
