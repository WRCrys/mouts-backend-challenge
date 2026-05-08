export type UserRole = 'Admin' | 'Manager' | 'Customer' | 'None';
export type UserStatus = 'Active' | 'Inactive' | 'Suspended';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
}

export interface CreateUserRequest {
  username: string;
  password: string;
  phone: string;
  email: string;
  status: UserStatus;
  role: UserRole;
}
