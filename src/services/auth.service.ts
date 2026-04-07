const API_URL = import.meta.env.AUTH_API_URL ?? 'http://127.0.0.1:3000/api/v1';

export const loginService = async (username: string, password: string) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Error en el servidor');
  }

  return response.json(); // Retorna el objeto con success, message y data
};

