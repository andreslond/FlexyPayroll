import { queryClient } from "./queryClient";

interface User {
  id: string;
  username: string;
  role: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

export class AuthService {
  private tokenKey = "payroll_token";
  private userKey = "payroll_user";

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUser(): User | null {
    const userStr = localStorage.getItem(this.userKey);
    return userStr ? JSON.parse(userStr) : null;
  }

  setAuth(authResponse: AuthResponse): void {
    localStorage.setItem(this.tokenKey, authResponse.token);
    localStorage.setItem(this.userKey, JSON.stringify(authResponse.user));
  }

  clearAuth(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    queryClient.clear();
  }

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }

  getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
}

export const authService = new AuthService();

export function useAuth() {
  return {
    isAuthenticated: authService.isAuthenticated(),
    user: authService.getUser(),
    login: authService.setAuth.bind(authService),
    logout: authService.clearAuth.bind(authService),
  };
}
