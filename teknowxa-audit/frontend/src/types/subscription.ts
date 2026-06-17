// src/types/subscription.ts
export interface Subscription {
    id: string;
companyId: string;
companyName?: string;
plan: 'Basic' | 'Professional' | 'Enterprise';
price: number;
billingCycle: 'monthly' | 'yearly';
status: 'active' | 'past_due' | 'canceled' | 'trialing';
apiCallsLimit: number;
storageLimit: number;
userLimit: number;
supportLevel: string;
startDate: string;
endDate: string;
autoRenew: boolean;
}