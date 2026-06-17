// src/services/revenueService.ts
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const revenueService = {
getSummary: async () => {
    const response = await axios.get(`${API_URL}/revenue/summary`);
    return response.data;
  }
};