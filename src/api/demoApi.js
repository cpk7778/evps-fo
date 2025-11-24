import axios from './axios';

// ApiResponse 래핑 해제
const extract = (res) => {
  const payload = (res && typeof res.status === 'number') ? res.data : res;
  if (payload && typeof payload.success === 'boolean') {
    if (payload.success) return payload.data;
    throw new Error(payload.message || 'API Error');
  }
  return payload;
};

export const DemoApi = {
  list(params = {}) {
    return axios.get('/api/demos', { params }).then(extract); // Demo[]
  },
  get(idx) {
    return axios.get(`/api/demos/${idx}`).then(extract); // Demo
  },
  create(data) {
    return axios.post('/api/demos', data).then(extract); // Demo
  },
  update(idx, data) {
    return axios.put(`/api/demos/${idx}`, data).then(extract); // Demo
  },
  remove(idx) {
    return axios.delete(`/api/demos/${idx}`).then(extract); // {}
  },
  count() {
    return axios.get('/api/demos/count').then(extract); // number
  },
  health() {
    return axios.get('/api/demos/health').then(extract); // string
  }
};