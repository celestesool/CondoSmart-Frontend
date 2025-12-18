import apiClient from './apiClient';

// Servicios para Condominios
export const condominioService = {
  list: (params) => apiClient.get('/condominios/', { params }),
  get: (id) => apiClient.get(`/condominios/${id}/`),
  create: (data) => apiClient.post('/condominios/', data),
  update: (id, data) => apiClient.patch(`/condominios/${id}/`, data),
  delete: (id) => apiClient.delete(`/condominios/${id}/`),
};

export const unidadService = {
  list: (params) => apiClient.get('/unidades/', { params }),
  get: (id) => apiClient.get(`/unidades/${id}/`),
  create: (data) => apiClient.post('/unidades/', data),
  update: (id, data) => apiClient.patch(`/unidades/${id}/`, data),
  delete: (id) => apiClient.delete(`/unidades/${id}/`),
};

export const residencyService = {
  list: (params) => apiClient.get('/ocupantes/', { params }),
  get: (id) => apiClient.get(`/ocupantes/${id}/`),
  create: (data) => apiClient.post('/ocupantes/', data),
  update: (id, data) => apiClient.patch(`/ocupantes/${id}/`, data),
  delete: (id) => apiClient.delete(`/ocupantes/${id}/`),
};

export const vehiculoService = {
  list: (params) => apiClient.get('/vehiculos/', { params }),
  get: (id) => apiClient.get(`/vehiculos/${id}/`),
  create: (data) => apiClient.post('/vehiculos/', data),
  update: (id, data) => apiClient.patch(`/vehiculos/${id}/`, data),
  delete: (id) => apiClient.delete(`/vehiculos/${id}/`),
};

export const mascotaService = {
  list: (params) => apiClient.get('/mascotas/', { params }),
  get: (id) => apiClient.get(`/mascotas/${id}/`),
  create: (data) => apiClient.post('/mascotas/', data),
  update: (id, data) => apiClient.patch(`/mascotas/${id}/`, data),
  delete: (id) => apiClient.delete(`/mascotas/${id}/`),
};

export const contratoService = {
  list: (params) => apiClient.get('/contratos/', { params }),
  get: (id) => apiClient.get(`/contratos/${id}/`),
  create: (data) => apiClient.post('/contratos/', data),
  update: (id, data) => apiClient.patch(`/contratos/${id}/`, data),
  delete: (id) => apiClient.delete(`/contratos/${id}/`),
  generarCargo: (id, periodo) =>
    apiClient.post(`/contratos/${id}/generar_cargo/`, { periodo }),
};

export default apiClient;

