// src/services/supportService.ts
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const supportService = {
getTickets: async (companyId: string) => {
    const response = await axios.get(`${API_URL}/support/tickets?companyId=${companyId}`);
    return response.data;
  },

  createTicket: async (ticket: any) => {
    const response = await axios.post(`${API_URL}/support/tickets`, ticket);
    return response.data;
  }
};