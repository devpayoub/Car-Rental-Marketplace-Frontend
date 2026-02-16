import {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    UserProfile,
    UpdateProfileRequest,
    ChangePasswordRequest,
    SendResetPasswordEmailRequest,
    ResetPasswordRequest
} from "../types";
import apiClient from "../../lib/apiClient";

export const userService = {
    // Authentication
    login: (data: LoginRequest) => apiClient.post<LoginResponse>('/api/user/login/', data),

    register: (data: RegisterRequest) => apiClient.post<RegisterResponse>('/api/user/register/', data),

    // Profile
    getProfile: () => apiClient.get<UserProfile>('/api/user/profile/'),

    updateProfile: (data: UpdateProfileRequest) => apiClient.put<UserProfile>('/api/user/profile/', data),

    // Password Management
    changePassword: (data: ChangePasswordRequest) => apiClient.post('/api/user/changepassword/', data),

    sendResetPasswordEmail: (data: SendResetPasswordEmailRequest) => apiClient.post('/api/user/send-reset-password-email/', data),

    resetPassword: (uid: string, token: string, data: ResetPasswordRequest) => apiClient.post(`/api/user/reset-password/${uid}/${token}/`, data),
};
