export interface User {
  name: string;
  email: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  isAdmin: boolean;
  userName: string;
}