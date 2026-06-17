// src/types/company.ts
export interface Company {
    id: string;
name: string;
email: string;
phone: string;
plan?: string;
isActive: boolean;
createdAt?: string;
}

export interface CompanyDTO {
name: string;
email: string;
phone: string;
}