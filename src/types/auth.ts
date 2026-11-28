export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthSession {
  authenticated: boolean;
  user: AuthUser | null;
}
