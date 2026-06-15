import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { Portfolio, Order, Invoice, AgencySettings, ContactSubmission } from '../types';
import { storage } from '../utils/storage';
import { defaultPortfolio } from '../data/defaultData';
import { generateId } from '../utils/image';

interface DataContextType {
    portfolio: Portfolio[];
    orders: Order[];
    invoices: Invoice[];
    settings: AgencySettings;
    contacts: ContactSubmission[];
    addPortfolio: (item: Omit<Portfolio, 'id' | 'createdAt'>) => void;
    updatePortfolio: (id: string, item: Partial<Portfolio>) => void;
    deletePortfolio: (id: string) => void;
    addOrder: (item: Omit<Order, 'id'>) => void;
    updateOrder: (id: string, item: Partial<Order>) => void;
    deleteOrder: (id: string) => void;
    addInvoice: (item: Omit<Invoice, 'id'>) => void;
    deleteInvoice: (id: string) => void;
    updateSettings: (item: Partial<AgencySettings>) => void;
    generateInvoiceNumber: () => string;
    addContact: (item: Omit<ContactSubmission, 'id' | 'date' | 'read'>) => void;
    markContactRead: (id: string) => void;
    deleteContact: (id: string) => void;
}

const DataContext = createContext<DataContextType | null>(null);

export function useData(): DataContextType {
    const ctx = useContext(DataContext);
    if (!ctx) throw new Error('useData harus digunakan di dalam DataProvider');
    return ctx;
}

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [settings, setSettings] = useState<AgencySettings>(storage.getSettings());
    const [contacts, setContacts] = useState<ContactSubmission[]>([]);
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const savedPortfolio = storage.getPortfolio();
        if (savedPortfolio.length === 0) {
            storage.setPortfolio(defaultPortfolio);
            setPortfolio(defaultPortfolio);
        } else {
            setPortfolio(savedPortfolio);
        }
        setOrders(storage.getOrders());
        setInvoices(storage.getInvoices());
        setSettings(storage.getSettings());
        setContacts(storage.getContacts());
        setInitialized(true);
    }, []);

    useEffect(() => {
        if (initialized) storage.setPortfolio(portfolio);
    }, [portfolio, initialized]);

    useEffect(() => {
        if (initialized) storage.setOrders(orders);
    }, [orders, initialized]);

    useEffect(() => {
        if (initialized) storage.setInvoices(invoices);
    }, [invoices, initialized]);

    useEffect(() => {
        if (initialized) storage.setSettings(settings);
    }, [settings, initialized]);

    useEffect(() => {
        if (initialized) storage.setContacts(contacts);
    }, [contacts, initialized]);

    const addPortfolio = useCallback((item: Omit<Portfolio, 'id' | 'createdAt'>) => {
        setPortfolio(prev => [{
            ...item,
            id: generateId(),
            createdAt: new Date().toISOString().split('T')[0],
        }, ...prev]);
    }, []);

    const updatePortfolio = useCallback((id: string, item: Partial<Portfolio>) => {
        setPortfolio(prev => prev.map(p => p.id === id ? { ...p, ...item } : p));
    }, []);

    const deletePortfolio = useCallback((id: string) => {
        setPortfolio(prev => prev.filter(p => p.id !== id));
    }, []);

    const addOrder = useCallback((item: Omit<Order, 'id'>) => {
        setOrders(prev => [{ ...item, id: generateId() }, ...prev]);
    }, []);

    const updateOrder = useCallback((id: string, item: Partial<Order>) => {
        setOrders(prev => prev.map(o => o.id === id ? { ...o, ...item } : o));
    }, []);

    const deleteOrder = useCallback((id: string) => {
        setOrders(prev => prev.filter(o => o.id !== id));
    }, []);

    const addInvoice = useCallback((item: Omit<Invoice, 'id'>) => {
        setInvoices(prev => [{ ...item, id: generateId() }, ...prev]);
    }, []);

    const deleteInvoice = useCallback((id: string) => {
        setInvoices(prev => prev.filter(i => i.id !== id));
    }, []);

    const updateSettings = useCallback((item: Partial<AgencySettings>) => {
        setSettings(prev => ({ ...prev, ...item }));
    }, []);

    const generateInvoiceNumber = useCallback(() => {
        const now = new Date();
        const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
        const count = invoices.length + 1;
        return `INV-${ym}-${String(count).padStart(3, '0')}`;
    }, [invoices.length]);

    const addContact = useCallback((item: Omit<ContactSubmission, 'id' | 'date' | 'read'>) => {
        setContacts(prev => [{
            ...item,
            id: generateId(),
            date: new Date().toISOString(),
            read: false,
        }, ...prev]);
    }, []);

    const markContactRead = useCallback((id: string) => {
        setContacts(prev => prev.map(c => c.id === id ? { ...c, read: true } : c));
    }, []);

    const deleteContact = useCallback((id: string) => {
        setContacts(prev => prev.filter(c => c.id !== id));
    }, []);

    const value = useMemo<DataContextType>(() => ({
        portfolio,
        orders,
        invoices,
        settings,
        contacts,
        addPortfolio,
        updatePortfolio,
        deletePortfolio,
        addOrder,
        updateOrder,
        deleteOrder,
        addInvoice,
        deleteInvoice,
        updateSettings,
        generateInvoiceNumber,
        addContact,
        markContactRead,
        deleteContact,
    }), [
        portfolio,
        orders,
        invoices,
        settings,
        contacts,
        addPortfolio,
        updatePortfolio,
        deletePortfolio,
        addOrder,
        updateOrder,
        deleteOrder,
        addInvoice,
        deleteInvoice,
        updateSettings,
        generateInvoiceNumber,
        addContact,
        markContactRead,
        deleteContact,
    ]);

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}