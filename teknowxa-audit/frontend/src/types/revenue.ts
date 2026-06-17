// src/types/revenue.ts
export interface Revenue {
    id: string;
companyId: string;
companyName?: string;
amount: number;
currency: string;
type: 'subscription' | 'one_time' | 'refund';
status: 'pending' | 'paid' | 'failed';
paymentMethod: 'card' | 'paypal' | 'bank';
invoiceNumber: string;
createdAt: string;
}

export interface RevenueSummary {
totalRevenue: number;
monthlyRevenue: Array<{ month: number; year: number; total: number }>;
recentTransactions: Revenue[];
}