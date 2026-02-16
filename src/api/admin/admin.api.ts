import apiClient from "../../lib/apiClient";
import { AdminActionResponse } from "../types";

export const adminService = {
    // Admin Agency Management
    approveAgency: (id: number) => apiClient.post<AdminActionResponse>(`/api/user/admin/agencies/${id}/approve/`),

    rejectAgency: (id: number) => apiClient.post<AdminActionResponse>(`/api/user/admin/agencies/${id}/reject/`),
};
