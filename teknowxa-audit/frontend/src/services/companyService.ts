// src/services/companyService.ts
import axios from 'axios';
import { Company, CompanyDTO } from '../types/company';

const API_URL = 'http://localhost:8080/api/v1';

export const companyService = {
getAll: async (): Promise<Company[]> => {
    const response = await axios.get(`${API_URL}/companies`);
    return response.data;
  },

  getById: async (id: string): Promise<Company> => {
    const response = await axios.get(`${API_URL}/companies/${id}`);
    return response.data;
  },

  create: async (company: CompanyDTO): Promise<Company> => {
    const response = await axios.post(`${API_URL}/companies`, company);
    return response.data;
  },

  update: async (id: string, company: CompanyDTO): Promise<Company> => {
    const response = await axios.put(`${API_URL}/companies/${id}`, company);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/companies/${id}`);
  }
};