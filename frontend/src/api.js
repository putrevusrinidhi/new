import axios from 'axios';

// Create axios instance with base configuration
const API = axios.create({
  baseURL: 'http://localhost:3001/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
API.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Portfolio API methods
export const portfolioAPI = {
  // Get all portfolio items
  getAll: () => API.get('/portfolio'),
  
  // Get specific portfolio item
  getById: (id) => API.get(`/portfolio/${id}`),
  
  // Create new portfolio item
  create: (item) => API.post('/portfolio', item),
  
  // Update portfolio item
  update: (id, item) => API.put(`/portfolio/${id}`, item),
  
  // Delete portfolio item
  delete: (id) => API.delete(`/portfolio/${id}`),
  
  // Get portfolio summary
  getSummary: () => API.get('/portfolio/stats/summary'),
};

export default API;
