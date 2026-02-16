import apiClient from '../../lib/apiClient';
import { Agency, CreateAgencyRequest, UpdateAgencyRequest, AgencyDashboardStats } from '../types';

export const agencyService = {
    // List all approved agencies (Public)
    getAllAgencies: (filters?: { status?: string }) => {
        const params = new URLSearchParams();
        if (filters?.status) params.append('status', filters.status);
        return apiClient.get<Agency[]>(`/api/agencies/?${params.toString()}`);
    },

    // Get current user's agency ("Me")
    getMyAgency: () => apiClient.get<Agency>('/api/agencies/me/'),

    // Get agency details (Public)
    getAgency: (id: number) => apiClient.get<Agency>(`/api/agencies/${id}/`),

    // Create agency (AGENCY role only)
    createAgency: (data: CreateAgencyRequest) => apiClient.post<Agency>('/api/agencies/', data),

    // Update agency (Owner only)
    updateAgency: (id: number, data: UpdateAgencyRequest) => apiClient.put<Agency>(`/api/agencies/${id}/`, data),

    // Delete agency (Owner or Admin)
    deleteAgency: (id: number) => apiClient.delete(`/api/agencies/${id}/`),

    // Get agency dashboard statistics
    getDashboardStats: () => apiClient.get<AgencyDashboardStats>('/api/agencies/dashboard/'),
};
