import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000' });

export function registerUser(data: { email: string; password: string }) {
  return api.post('/user/register', data).then((r) => r.data);
}

export function loginUser(data: { email: string; password: string }) {
  return api.post('/user/login', data).then((r) => r.data);
}
