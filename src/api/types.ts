// API Types and Interfaces

// User Authentication
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    name: string;
    password: string;
    password2: string;
    role: UserRole;
    tc: boolean;
    phone?: string;
}

export interface LoginResponse {
    token: {
        access: string;
        refresh: string;
    };
    msg: string;
}

export interface RegisterResponse {
    msg: string;
}

// User Profile
export interface UserProfile {
    id: number;
    email: string;
    name: string;
    role: UserRole;
    phone?: string;
    avatar?: string;
    created_at: string;
}

export interface UpdateProfileRequest {
    email?: string;
    name?: string;
    role?: UserRole;
    phone?: string;
}

export type UserRole = "ADMIN" | "AGENCY" | "CUSTOMER";

// Password Management
export interface ChangePasswordRequest {
    old_password: string;
    new_password: string;
    new_password_confirm: string;
}

export interface SendResetPasswordEmailRequest {
    email: string;
}

export interface ResetPasswordRequest {
    password: string;
    password2: string;
}

// Admin Actions
export interface AdminActionResponse {
    message: string;
}

// API Error Response
export interface ApiErrorResponse {
    message?: string;
    detail?: string;
    errors?: Record<string, string[]>;
}

// Agency Types
export interface Agency {
    id: number;
    user: number;
    user_email?: string;
    user_name?: string;
    name: string;
    logo?: string;
    description: string;
    location_city: string;
    location_country: string;
    phone: string;
    email: string;
    website?: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    created_at?: string;
    updated_at?: string;
}

export interface CreateAgencyRequest {
    name: string;
    description: string;
    location_city: string;
    location_country: string;
    phone: string;
    email: string;
    website?: string;
    logo?: string;
}

export interface UpdateAgencyRequest extends Partial<CreateAgencyRequest> { }

export interface AgencyDashboardStats {
    total_cars: number;
    total_bookings: number;
    active_bookings: number;
    monthly_revenue: number;
}

// Car Types
export interface CarImage {
    id: number;
    image: string;
    is_primary: boolean;
    created_at: string;
}

export interface Car {
    id: number;
    agency: number;
    agency_details?: Agency;
    title: string;
    brand: string;
    model: string;
    year: number;
    category: string;
    transmission: string;
    fuel_type: string;
    engine_power?: string;
    mileage?: number;
    seats?: number;
    doors?: number;
    color?: string;
    license_plate?: string;
    description?: string;
    price_per_day: string | number;
    price_per_week?: string | number;
    price_per_month?: string | number;
    security_deposit?: string | number;
    location_city: string;
    location_country: string;
    available: boolean;
    availability_start_date?: string;
    availability_end_date?: string;
    features?: any;
    images?: CarImage[];
    primary_image?: string;
    agency_name?: string;
    created_at?: string;
    updated_at?: string;
}

export interface CreateCarRequest {
    title: string;
    brand: string;
    model: string;
    year: number;
    category: string;
    transmission: string;
    fuel_type: string;
    engine_power?: string;
    mileage?: number;
    seats?: number;
    doors?: number;
    color?: string;
    license_plate?: string;
    description?: string;
    price_per_day: number;
    price_per_week?: number;
    price_per_month?: number;
    security_deposit?: number;
    location_city: string;
    location_country: string;
    available?: boolean;
    features?: Record<string, boolean> | string;
    images_upload?: File[] | string[];
}

export interface UpdateCarRequest extends Partial<CreateCarRequest> { }

export interface CarFilters {
    agency?: number;
    available?: boolean;
    brand__icontains?: string;
    category?: string;
    city?: string;
    fuel_type?: string;
    max_price?: number;
    min_price?: number;
    model__icontains?: string;
    ordering?: string;
    search?: string;
    transmission?: string;
    available_from?: string;
    available_to?: string;
}

// Booking Types
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export interface Booking {
    id: number;
    car: number;
    car_details?: Car;
    customer: number;
    customer_name?: string;
    customer_email?: string;
    customer_phone?: string;
    start_date: string;
    end_date: string;
    total_price: string | number;
    status: BookingStatus;
    notes?: string;
    pickup_location?: string;
    dropoff_location?: string;
    created_at: string;
    updated_at: string;
    confirmed_at?: string;
}

export interface CreateBookingRequest {
    car: number;
    start_date: string;
    end_date: string;
    customer_name?: string;
    customer_email?: string;
    customer_phone: string;
    notes?: string;
    pickup_location?: string;
    dropoff_location?: string;
}

export interface UpdateBookingRequest {
    start_date?: string;
    end_date?: string;
    status?: BookingStatus;
}

export interface CancelBookingRequest {
    reason: string;
    notes?: string;
}

// Contact Types
export interface ContactRequest {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
}

export interface ContactResponse extends ContactRequest {
    id: number;
    created_at: string;
    status: 'NEW' | 'READ' | 'REPLIED';
}
