import { apiRequest } from '@/lib/api/client';
import type { AuthResponse } from '@/types';

export interface Credentials {
  email: string;
  password: string;
}

export const register = (credentials: Credentials) =>
  apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

export const login = (credentials: Credentials) =>
  apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
