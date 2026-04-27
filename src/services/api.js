import axios from 'axios';

const BACKEND_IP = '10.30.56.140'; // yahan IP change karna
const API_BASE_URL = `http://${BACKEND_IP}:8000`;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const mockLogin = async (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockToken = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('userEmail', email);
      resolve({ token: mockToken });
    }, 500);
  });
};

export const mockRegister = async (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockToken = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('userEmail', email);
      resolve({ token: mockToken });
    }, 500);
  });
};

export const generateVideo = async (imageFile, audioFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('audio', audioFile);
  
  const response = await api.post('/generate', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getJobStatus = async (jobId) => {
  const response = await api.get(`/status/${jobId}`);
  return response.data;
};

export const getPreviewUrl = (jobId) => {
  return `${API_BASE_URL}/result/${jobId}/sadtalker`;
};

export const getFinalUrl = (jobId) => {
  return `${API_BASE_URL}/result/${jobId}/final`;
};

export default api;
