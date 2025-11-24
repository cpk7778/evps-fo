import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_SITE_ID = import.meta.env.VITE_SITE_ID;
const getLang = localStorage.getItem('site-locale');

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false, // CSRF 쿠키 처리용 true 사용, false 미 사용
});
// CSRF 토큰 사용시 저장 변수
let csrfToken = null;

// Axios 요청 인터셉터 공통 처리 필요시 사용

export default api;