// src/services/monitoringService.ts
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const monitoringService = {
getHealth: async () => {
    const response = await axios.get(`${API_URL}/monitoring/health`);
    return response.data;
  },

  getMetrics: async () => {
    const response = await axios.get(`${API_URL}/monitoring/metrics`);
    return response.data;
  }
};