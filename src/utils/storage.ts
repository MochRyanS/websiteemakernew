import type { Portfolio, Order, Invoice, AgencySettings, Admin, Session, ContactSubmission } from '../types';

const KEYS = {
    PORTFOLIO: 'websiteemaker_portfolio',
    ORDERS: 'websiteemaker_orders',
    INVOICES: 'websiteemaker_invoices',
    SETTINGS: 'websiteemaker_settings',
    ADMIN: 'websiteemaker_admin',
    SESSION: 'websiteemaker_session',
    CONTACTS: 'websiteemaker_contacts',   // ← TAMBAHKAN INI
} as const;

function getItem<T>(key: string, fallback: T): T {
    try {
        const raw = localStorage.getItem(key);
        return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
        return fallback;
    }
}

function setItem<T>(key: string, value: T): void {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('LocalStorage write failed:', e);
    }
}

const DEFAULT_SETTINGS: AgencySettings = {
    logo: '',
    agencyName: 'Websiteemaker',
    email: 'hello@websiteemaker.com',
    whatsapp: '+6281234567890',
    instagram: '@websiteemaker',
    tiktok: '@websiteemaker',
    address: 'Jakarta, Indonesia',
    bankAccount: 'BCA - 1234567890 - Websiteemaker',
    invoiceFooter: 'Terima kasih atas kepercayaan Anda.',
};

export const storage = {
    getPortfolio: (): Portfolio[] => getItem<Portfolio[]>(KEYS.PORTFOLIO, []),
    setPortfolio: (data: Portfolio[]) => setItem(KEYS.PORTFOLIO, data),

    getOrders: (): Order[] => getItem<Order[]>(KEYS.ORDERS, []),
    setOrders: (data: Order[]) => setItem(KEYS.ORDERS, data),

    getInvoices: (): Invoice[] => getItem<Invoice[]>(KEYS.INVOICES, []),
    setInvoices: (data: Invoice[]) => setItem(KEYS.INVOICES, data),

    getSettings: (): AgencySettings => getItem<AgencySettings>(KEYS.SETTINGS, DEFAULT_SETTINGS),
    setSettings: (data: AgencySettings) => setItem(KEYS.SETTINGS, data),

    getAdmin: (): Admin | null => getItem<Admin | null>(KEYS.ADMIN, null),
    setAdmin: (data: Admin) => setItem(KEYS.ADMIN, data),

    getSession: (): Session | null => getItem<Session | null>(KEYS.SESSION, null),
    setSession: (data: Session) => setItem(KEYS.SESSION, data),
    clearSession: () => localStorage.removeItem(KEYS.SESSION),

    getContacts: (): ContactSubmission[] => getItem<ContactSubmission[]>(KEYS.CONTACTS, []),
    setContacts: (data: ContactSubmission[]) => setItem(KEYS.CONTACTS, data),
};