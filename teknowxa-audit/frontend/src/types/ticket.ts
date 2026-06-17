// src/types/ticket.ts
export interface TicketMessage {
    id: string;
userId: string;
message: string;
isInternal: boolean;
createdAt: string;
}

export interface Ticket {
id: string;
ticketId: string;
companyId: string;
subject: string;
category: 'technical' | 'billing' | 'general';
priority: 'low' | 'medium' | 'high' | 'critical';
status: 'open' | 'in_progress' | 'resolved' | 'closed';
messages: TicketMessage[];
createdAt: string;
}