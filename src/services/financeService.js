import apiClient from './apiClient';

// Servicios para Configuración de Expensas
export const configExpensaService = {
  list: (params) => apiClient.get('/config-expensas/', { params }),
  get: (id) => apiClient.get(`/config-expensas/${id}/`),
  create: (data) => apiClient.post('/config-expensas/', data),
  update: (id, data) => apiClient.patch(`/config-expensas/${id}/`, data),
  delete: (id) => apiClient.delete(`/config-expensas/${id}/`),
};

export const gastoService = {
  list: (params) => apiClient.get('/gastos/', { params }),
  get: (id) => apiClient.get(`/gastos/${id}/`),
  create: (data) => apiClient.post('/gastos/', data),
  update: (id, data) => apiClient.patch(`/gastos/${id}/`, data),
  delete: (id) => apiClient.delete(`/gastos/${id}/`),
};

export const cargoService = {
  list: (params) => apiClient.get('/cargos/', { params }),
  get: (id) => apiClient.get(`/cargos/${id}/`),
  create: (data) => apiClient.post('/cargos/', data),
  update: (id, data) => apiClient.patch(`/cargos/${id}/`, data),
  delete: (id) => apiClient.delete(`/cargos/${id}/`),
};

export const pagoService = {
  list: (params) => apiClient.get('/pagos/', { params }),
  get: (id) => apiClient.get(`/pagos/${id}/`),
  create: (data) => apiClient.post('/pagos/', data),
  update: (id, data) => apiClient.patch(`/pagos/${id}/`, data),
  delete: (id) => apiClient.delete(`/pagos/${id}/`),
};

export const estadoCuentaService = {
  get: (userId) => apiClient.get(`/estado-cuenta/${userId}/`),
  generarReporte: (userId, params) =>
    apiClient.get(`/estado-cuenta/${userId}/`, { params }),
};

export default apiClient;

