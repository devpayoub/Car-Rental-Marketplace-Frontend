import apiClient from '../../lib/apiClient';
import { Car, CreateCarRequest, UpdateCarRequest, CarFilters } from '../types';

export const carService = {
    // List cars with filters (Public)
    getAllCars: (filters?: CarFilters) => {
        const params = new URLSearchParams();
        if (filters) {
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    params.append(key, value.toString());
                }
            });
        }
        return apiClient.get<Car[]>(`/api/cars/?${params.toString()}`);
    },

    // Get car details (Public)
    getCar: (id: number) => apiClient.get<Car>(`/api/cars/${id}/`),

    // Create car (AGENCY only)
    createCar: (data: CreateCarRequest | FormData) => {
        const isFormData = data instanceof FormData;
        return apiClient.post<Car>('/api/cars/', data, {
            headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined
        });
    },

    // Update car (Owner agency only)
    updateCar: (id: number, data: UpdateCarRequest | FormData) => {
        const isFormData = data instanceof FormData;
        return apiClient.put<Car>(`/api/cars/${id}/`, data, {
            headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined
        });
    },

    // Delete car (Owner agency only)
    deleteCar: (id: number) => apiClient.delete(`/api/cars/${id}/`),
};
