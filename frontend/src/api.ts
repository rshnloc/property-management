import { Property, Tenant, Lease, Payment, MaintenanceRequest, DashboardStats } from './types';

const API_BASE = '/api';

export const api = {
  // Dashboard
  getDashboardStats: async (): Promise<DashboardStats> => {
    const res = await fetch(`${API_BASE}/dashboard`);
    if (!res.ok) throw new Error('Failed to fetch dashboard stats');
    return res.json();
  },

  // Properties
  getProperties: async (): Promise<Property[]> => {
    const res = await fetch(`${API_BASE}/properties`);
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
  deleteProperty: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/properties/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete property');
  },

  // Tenants
  getTenants: async (): Promise<Tenant[]> => {
    const res = await fetch(`${API_BASE}/tenants`);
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
  deleteTenant: async (id: number): Promise<void> => {
    const res = await fetch(`${API_BASE}/tenants/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete tenant');
  },

  // Leases
  getLeases: async (): Promise<Lease[]> => {
    const res = await fetch(`${API_BASE}/leases`);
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

  // Payments
  getPayments: async (): Promise<Payment[]> => {
    const res = await fetch(`${API_BASE}/payments`);
    if (!res.ok) throw new Error('Failed to fetch payments');
    return res.json();
  },
  createPayment: async (data: Partial<Payment>): Promise<Payment> => {
    const res = await fetch(`${API_BASE}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to record payment');
    return res.json();
  },

  // Maintenance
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
    if (!res.ok) throw new Error('Failed to create maintenance request');
    return res.json();
  },
  updateMaintenanceStatus: async (id: number, status: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/maintenance/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Failed to update maintenance status');
  },
};
