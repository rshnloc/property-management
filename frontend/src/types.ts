export interface Property {
  id: number;
  title: string;
  address: string;
  property_type: string;
  rent_amount: number;
  deposit_amount: number;
  bedrooms: number;
  bathrooms: number;
  status: 'Available' | 'Rented' | 'Maintenance';
  image_url: string;
  created_at: string;
}

export interface Tenant {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  emergency_contact: string;
  status: 'Active' | 'Prospective' | 'Former';
  created_at: string;
}

export interface Lease {
  id: number;
  property_id: number;
  tenant_id: number;
  start_date: string;
  end_date: string;
  monthly_rent: number;
  security_deposit: number;
  status: 'Active' | 'Expired' | 'Terminated';
  created_at: string;
  property_title?: string;
  tenant_name?: string;
}

export interface Payment {
  id: number;
  lease_id: number;
  amount: number;
  payment_date: string;
  payment_method: string;
  status: 'Completed' | 'Pending' | 'Overdue';
  notes: string;
  property_title?: string;
  tenant_name?: string;
}

export interface MaintenanceRequest {
  id: number;
  property_id: number;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Open' | 'In Progress' | 'Resolved';
  reported_date: string;
  resolved_date?: string;
  property_title?: string;
}

export interface DashboardStats {
  total_properties: number;
  rented_properties: number;
  available_properties: number;
  total_tenants: number;
  active_leases: number;
  pending_maintenance: number;
  total_collected_revenue: number;
}
