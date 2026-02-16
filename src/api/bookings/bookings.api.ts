import apiClient from '../../lib/apiClient';
import { Booking, CreateBookingRequest, UpdateBookingRequest } from '../types';

export const bookingService = {
    // Create booking (CUSTOMER only)
    createBooking: (data: CreateBookingRequest) => apiClient.post<Booking>('/api/bookings/', data),

    // List user's bookings (Public/Authenticated)
    getAllBookings: () => apiClient.get<Booking[]>('/api/bookings/'),

    // Get booking details
    getBooking: (id: number) => apiClient.get<Booking>(`/api/bookings/${id}/`),

    // Update booking
    updateBooking: (id: number, data: UpdateBookingRequest) => apiClient.put<Booking>(`/api/bookings/${id}/`, data),

    // Cancel booking
    cancelBooking: (id: number, data: { reason: string; notes?: string }) => apiClient.post(`/api/bookings/${id}/cancel/`, data),

    // Complete booking (Agency only)
    completeBooking: (id: number) => apiClient.post<Booking>(`/api/bookings/${id}/complete/`),

    // Confirm booking (Agency only)
    confirmBooking: (id: number) => apiClient.post<Booking>(`/api/bookings/${id}/confirm/`)
};
