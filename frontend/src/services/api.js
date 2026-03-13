import axios from 'axios';

// Base API instance for Laravel backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
});

// Request interceptor — attach auth token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('vanime_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('vanime_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

/* ─── Anime Endpoints ─────────────────────────────────────────── */

export const animeService = {
  /** Get paginated anime list */
  getAll: (params = {}) => api.get('/anime', { params }),

  /** Get single anime by ID */
  getById: (id) => api.get(`/anime/${id}`),

  /** Get episodes for an anime */
  getEpisodes: (id) => api.get(`/anime/${id}/episodes`),

  /** Search anime */
  search: (query, params = {}) => api.get('/anime/search', { params: { q: query, ...params } }),

  /** Get trending anime */
  getTrending: () => api.get('/anime/trending'),

  /** Get recently updated */
  getRecentlyUpdated: () => api.get('/anime/recently-updated'),

  /** Get popular anime */
  getPopular: () => api.get('/anime/popular'),

  /** Get anime by genre */
  getByGenre: (genre) => api.get('/anime', { params: { genre } }),
};

/* ─── Watchlist Endpoints ─────────────────────────────────────── */

export const watchlistService = {
  getAll: () => api.get('/watchlist'),
  add: (animeId) => api.post('/watchlist', { anime_id: animeId }),
  remove: (animeId) => api.delete(`/watchlist/${animeId}`),
  updateProgress: (animeId, episodeId) =>
    api.put(`/watchlist/${animeId}/progress`, { episode_id: episodeId }),
};

/* ─── Auth Endpoints ──────────────────────────────────────────── */

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
};

export default api;
