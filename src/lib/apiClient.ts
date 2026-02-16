import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { authMiddleware } from './authMiddleware';

// Create Axios instance
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = authMiddleware.getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log("Attaching Authorization header:", config.headers.Authorization);
        } else {
            console.warn('No access token found in localStorage during request setup.');
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error: AxiosError) => {
        // Handle global errors here (e.g., 401 Unauthorized)
        if (error.response && error.response.status === 401) {
            // Token expired or invalid
            authMiddleware.clearTokens();
            // Optional: Redirect to login or dispatch specific action
            // window.location.href = '/auth'; // Only if force redirect is desired
        }
        return Promise.reject(error);
    }
);

export default apiClient;
