export interface Portfolio {
    id: string;
    name: string;
    category: PortfolioCategory;
    technology: string[];
    thumbnail: string;
    description: string;
    websiteUrl: string;
    featured: boolean;
    published: boolean;
    createdAt: string;
}

export type PortfolioCategory =
    | 'Company Profile'
    | 'Landing Page'
    | 'E-Commerce'
    | 'Web Application'
    | 'UI/UX Design'
    | 'Maintenance';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
    'Company Profile',
    'Landing Page',
    'E-Commerce',
    'Web Application',
    'UI/UX Design',
    'Maintenance',
];

export interface Order {
    id: string;
    customerName: string;
    company: string;
    email: string;
    whatsapp: string;
    websiteType: string;
    price: number;
    status: OrderStatus;
    date: string;
    notes: string;
}

export type OrderStatus = 'Menunggu' | 'Diproses' | 'Selesai' | 'Dibatalkan';

export const ORDER_STATUSES: OrderStatus[] = ['Menunggu', 'Diproses', 'Selesai', 'Dibatalkan'];

export const WEBSITE_TYPES = [
    'Company Profile',
    'Landing Page',
    'E-Commerce',
    'Web Application',
    'UI/UX Design',
    'Maintenance',
    'Custom',
];

export interface Invoice {
    id: string;
    orderId: string;
    invoiceNumber: string;
    date: string;
    customerName: string;
    company: string;
    email: string;
    service: string;
    price: number;
    subtotal: number;
    total: number;
}

export interface AgencySettings {
    logo: string;
    agencyName: string;
    email: string;
    whatsapp: string;
    instagram: string;
    tiktok: string;
    address: string;
    bankAccount: string;
    invoiceFooter: string;
}

export interface Admin {
    loginId: string;
    passwordHash: string;
}

export interface Session {
    loginId: string;
    expiresAt: number;
}

export interface ToastItem {
    id: string;
    message: string;
    type: 'success' | 'error' | 'info';
}

export type SortDirection = 'asc' | 'desc';

export interface FAQItem {
    question: string;
    answer: string;
}

export interface ContactSubmission {
    id: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    date: string;
    read: boolean;
}