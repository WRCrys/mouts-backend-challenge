export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthUser {
  token: string;
  email: string;
  name: string;
  role: string;
}
