// src/services/subscriptionService.ts
import axios from 'axios';
import { Subscription } from '../types/subscription';

const API_URL = 'http://localhost:8080/api';

export const subscriptionService = {
getByCompany: async (companyId: string): Promise<Subscription[]> => {
    const response = await axios.get(`${API_URL}/subscriptions/company/${companyId}`);
    return response.data;
  },

  create: async (subscription: Partial<Subscription>): Promise<Subscription> => {
    const response = await axios.post(`${API_URL}/subscriptions`, subscription);
    return response.data;
  },

  cancel: async (id: string): Promise<Subscription> => {
    const response = await axios.put(`${API_URL}/subscriptions/${id}/cancel`);
    return response.data;
  }
};