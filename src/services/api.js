import axios from 'axios';

// Placeholder client. Not used yet — the PHP backend is out of scope for stage 1.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
});
