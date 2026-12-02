import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

export const employeeApi = {
  list: (params) => api.get('/funcionarios/', { params }),
  get: (matricula) => api.get(`/funcionarios/${matricula}`),
  create: (data) => api.post('/funcionarios/', data),
};

export const contractApi = {
  list: (params) => api.get('/contratos/', { params }),
  create: (data) => api.post('/contratos/', data),
};

export const assetApi = {
  list: () => api.get('/ativos/'),
  create: (data) => api.post('/ativos/', data),
  vincular: (data) => api.post('/ativos/vincular', data),
};

export default api;
