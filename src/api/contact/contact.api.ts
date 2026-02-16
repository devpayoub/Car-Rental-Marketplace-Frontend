import apiClient from '../../lib/apiClient';
import { ContactRequest, ContactResponse } from '../types';

export const contactService = {
    submitContactForm: (data: ContactRequest) => apiClient.post<ContactResponse>('/api/contact/', data),
};
