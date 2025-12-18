import axios from 'axios';

// Usar variable de entorno o fallback al backend desplegado
const API_URL = process.env.REACT_APP_API_URL || 'https://condosmart-backend.onrender.com/api/v1';

const apiClient = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
});

// Log para verificar la URL en desarrollo
if (process.env.NODE_ENV === 'development') {
    console.log('🔗 API URL configurada:', API_URL);
}

apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default apiClient;
