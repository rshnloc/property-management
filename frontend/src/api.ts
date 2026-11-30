import {
  Property, Tenant, Lease, Payment, Expense, Vendor,
  MaintenanceRequest, Inspection, Document, Notification,
  DashboardStats, FinancialSummary
} from './types';

const API_BASE = '/api';

export const api = {
  // Dashboard & Analytics
  getDashboardStats: async (): Promise<DashboardStats> => {
    const res = await fetch(`${API_BASE}/dashboard`);
    if (!res.ok) throw new Error('Failed to fetch dashboard stats');
    return res.json();
  },
  getFinancialSummary: async (): Promise<FinancialSummary> => {
    const res = await fetch(`${API_BASE}/finances/summary`);
    if (!res.ok) throw new Error('Failed to fetch financial summary');
    return res.json();
  },

  // Properties
  getProperties: async (filters?: { status?: string; prop_type?: string }): Promise<Property[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.prop_type) params.append('prop_type', filters.prop_type);
    const res = await fetch(`${API_BASE}/properties?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch properties');
    return res.json();
  },
  createProperty: async (data: Partial<Property>): Promise<Property> => {
    const res = await fetch(`${API_BASE}/properties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create property');
    return res.json();
  },
  updateProperty: async (id: number, data: Partial<Property>): Promise<Property> => {
    const res = await fetch(`${API_BASE}/properties/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update property');
    return res.json();
  },
  deleteProperty: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/properties/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete property');
  },

  // Tenants
  getTenants: async (search?: string): Promise<Tenant[]> => {
    const url = search ? `${API_BASE}/tenants?search=${encodeURIComponent(search)}` : `${API_BASE}/tenants`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch tenants');
    return res.json();
  },
  createTenant: async (data: Partial<Tenant>): Promise<Tenant> => {
    const res = await fetch(`${API_BASE}/tenants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create tenant');
    return res.json();
  },
  updateTenant: async (id: number, data: Partial<Tenant>): Promise<Tenant> => {
    const res = await fetch(`${API_BASE}/tenants/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update tenant');
    return res.json();
  },
  deleteTenant: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/tenants/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete tenant');
  },

  // Leases
  getLeases: async (status?: string): Promise<Lease[]> => {
    const url = status ? `${API_BASE}/leases?status=${encodeURIComponent(status)}` : `${API_BASE}/leases`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch leases');
    return res.json();
  },
  createLease: async (data: Partial<Lease>): Promise<Lease> => {
    const res = await fetch(`${API_BASE}/leases`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create lease');
    return res.json();
  },
  updateLease: async (id: number, data: Partial<Lease>): Promise<Lease> => {
    const res = await fetch(`${API_BASE}/leases/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update lease');
    return res.json();
  },

  // Finances: Payments & Expenses
  getPayments: async (): Promise<Payment[]> => {
    const res = await fetch(`${API_BASE}/finances/payments`);
    if (!res.ok) throw new Error('Failed to fetch payments');
    return res.json();
  },
  createPayment: async (data: Partial<Payment>): Promise<Payment> => {
    const res = await fetch(`${API_BASE}/finances/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to record payment');
    return res.json();
  },
  getExpenses: async (): Promise<Expense[]> => {
    const res = await fetch(`${API_BASE}/finances/expenses`);
    if (!res.ok) throw new Error('Failed to fetch expenses');
    return res.json();
  },
  createExpense: async (data: Partial<Expense>): Promise<Expense> => {
    const res = await fetch(`${API_BASE}/finances/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to record expense');
    return res.json();
  },

  // Maintenance Tickets
  getMaintenanceRequests: async (): Promise<MaintenanceRequest[]> => {
    const res = await fetch(`${API_BASE}/maintenance`);
    if (!res.ok) throw new Error('Failed to fetch maintenance requests');
    return res.json();
  },
  createMaintenanceRequest: async (data: Partial<MaintenanceRequest>): Promise<MaintenanceRequest> => {
    const res = await fetch(`${API_BASE}/maintenance`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create maintenance ticket');
    return res.json();
  },
  updateMaintenanceRequest: async (id: number, data: Partial<MaintenanceRequest>): Promise<MaintenanceRequest> => {
    const res = await fetch(`${API_BASE}/maintenance/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update maintenance ticket');
    return res.json();
  },

  // Vendors
  getVendors: async (): Promise<Vendor[]> => {
    const res = await fetch(`${API_BASE}/operations/vendors`);
    if (!res.ok) throw new Error('Failed to fetch vendors');
    return res.json();
  },
  createVendor: async (data: Partial<Vendor>): Promise<Vendor> => {
    const res = await fetch(`${API_BASE}/operations/vendors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create vendor');
    return res.json();
  },

  // Inspections
  getInspections: async (): Promise<Inspection[]> => {
    const res = await fetch(`${API_BASE}/operations/inspections`);
    if (!res.ok) throw new Error('Failed to fetch inspections');
    return res.json();
  },
  createInspection: async (data: Partial<Inspection>): Promise<Inspection> => {
    const res = await fetch(`${API_BASE}/operations/inspections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create inspection');
    return res.json();
  },

  // Documents
  getDocuments: async (): Promise<Document[]> => {
    const res = await fetch(`${API_BASE}/operations/documents`);
    if (!res.ok) throw new Error('Failed to fetch documents');
    return res.json();
  },
  createDocument: async (data: Partial<Document>): Promise<Document> => {
    const res = await fetch(`${API_BASE}/operations/documents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to record document');
    return res.json();
  },

  // Notifications
  getNotifications: async (): Promise<Notification[]> => {
    const res = await fetch(`${API_BASE}/operations/notifications`);
    if (!res.ok) throw new Error('Failed to fetch notifications');
    return res.json();
  },
  markNotificationRead: async (id: number): Promise<void> => {
    await fetch(`${API_BASE}/operations/notifications/${id}/read`, { method: 'PATCH' });
  }
};
