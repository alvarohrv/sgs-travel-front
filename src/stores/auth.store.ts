import { map } from 'nanostores';

export interface User {
  id: number;
  username: string;
  role: 'ADMIN' | 'SOLICITANTE' | 'SUPERADMIN';
}

export interface AuthState {
  data: {
    token: string | null;
    user: User | null;
  },
  isAuthenticated: boolean;
}


export const $auth = map<AuthState>({
  data: {
    token: null,
    user: null,
  },
  isAuthenticated: false,
});

// Función para limpiar sesión (Logout)
export const logout = () => {
  $auth.set({ data: { token: null, user: null }, isAuthenticated: false });
  localStorage.removeItem('sgs_token');
};