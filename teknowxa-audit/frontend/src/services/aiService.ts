// src/services/aiService.ts
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const aiService = {
getTasks: async () => {
    const response = await axios.get(`${API_URL}/ai/tasks`);
    return response.data;
  },

  analyze: async (type: string, data?: any) => {
    const response = await axios.post(`${API_URL}/ai/analyze`, { type, data });
    return response.data;
  },

  predict: async () => {
    const response = await axios.get(`${API_URL}/ai/predict`);
    return response.data;
  }
};