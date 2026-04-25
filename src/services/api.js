import axios from 'axios';

// L'URL de l'API s'adaptera automatiquement : sur Vercel ce sera l'URL de production, en local ce sera localhost.
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const STORAGE_BASE_URL = `${API_BASE_URL}/storage`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

export const getStorageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${STORAGE_BASE_URL}/${path}`;
};

// Endpoints
export const homeApi = () => api.get('/');
export const teamApi = () => api.get('/qui-sommes-nous');
export const servicesApi = () => api.get('/nos-services');
export const completedProjectsApi = () => api.get('/nos-realisations');
export const ongoingProjectsApi = () => api.get('/en-cours-de-realisation');
export const jobsApi = () => api.get('/offres-d-emploi');
export const jobDetailApi = (id) => api.get(`/offres-d-emploi/${id}`);
export const contactApi = (data) => api.post('/contact', data);
export const postulerApi = (offreId, formData) => api.post(`/offres-d-emploi/${offreId}/postuler`, formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const settingsApi = () => api.get('settings-public');

export default api;
