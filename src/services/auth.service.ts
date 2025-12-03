import { apiService } from './api.service';
import { API_CONFIG } from '../config/api.config';
import type {
  LoginRequest,
  LoginWithGoogleRequest,
  SignUpRequest,
  AuthResponse,
  User,
} from '../types/api';

class AuthService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async login(request: LoginRequest): Promise<AuthResponse> {
    // In production: const response = await apiService.post<AuthResponse>(API_CONFIG.endpoints.auth.login, request);
    // return response.data;
    
    // Mock response
    return this.getMockAuthResponse(request.email);
  }

  async loginWithGoogle(request: LoginWithGoogleRequest): Promise<AuthResponse> {
    // In production: const response = await apiService.post<AuthResponse>(API_CONFIG.endpoints.auth.googleLogin, request);
    // return response.data;
    
    // Mock response
    return this.getMockAuthResponse('user@gmail.com');
  }

  async signUp(request: SignUpRequest): Promise<AuthResponse> {
    // In production: const response = await apiService.post<AuthResponse>(API_CONFIG.endpoints.auth.signUp, request);
    // return response.data;
    
    // Mock response
    return this.getMockAuthResponse(request.email, request.name);
  }

  async logout(): Promise<void> {
    // In production: await apiService.post(API_CONFIG.endpoints.auth.logout);
    
    // Clear local storage
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  }

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem('auth_token');
    if (!token) return null;

    // In production: const response = await apiService.get<User>(API_CONFIG.endpoints.auth.me);
    // return response.data;
    
    // Mock response
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  private async getMockAuthResponse(email: string, name?: string): Promise<AuthResponse> {
    const user: User = {
      id: `user_${Date.now()}`,
      email,
      name: name || email.split('@')[0],
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop`,
      createdAt: new Date().toISOString(),
    };

    const token = `mock_token_${Date.now()}`;

    // Store in localStorage
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user', JSON.stringify(user));

    return {
      user,
      token,
    };
  }
}

export const authService = new AuthService();
