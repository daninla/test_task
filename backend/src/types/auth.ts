export interface PublicUser {
  id: number;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: PublicUser;
}
