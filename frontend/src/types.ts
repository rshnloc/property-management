export interface Owner {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  company_name?: string;
  tax_identifier?: string;
  remittance_address?: string;
  management_fee_percentage?: number;
  created_at: string;
  properties_count?: number;
}

export interface Property {
  id: number;
  owner_id?: number;
  title: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  property_type: 'Apartment' | 'Single Family' | 'Condo' | 'Townhouse' | 'Studio' | 'Commercial';
  square_feet: number;
  rent_amount: number;
  deposit_amount: number;
  bedrooms: number;
  bathrooms: number;
  year_built: number;
  pet_friendly: boolean;
  parking_spots: number;
  status: 'Available' | 'Rented' | 'Maintenance' | 'Under Renovation';
  image_url: string;
  amenities: string;
  notes: string;
  created_at: string;
  owner_name?: string;
  active_tenant_name?: string;
}

export interface Tenant {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  employer_demo_name?: string;
  income_level?: number;
  credit_rating?: string;
  status: 'Active' | 'Prospective' | 'Former' | 'Evicted';
  notes?: string;
  created_at: string;
  current_lease_id?: number;
  current_property_title?: string;
}

export interface Lease {
  id: number;
  property_id: number;
  tenant_id: number;
  start_date: string;
  end_date: string;
  monthly_rent: number;
  security_deposit: number;
  late_fee_days?: number;
  late_fee_amount?: number;
  terms_summary?: string;
  status: 'Active' | 'Expired' | 'Terminated' | 'Pending Signature';
  created_at: string;
  property_title?: string;
  property_address?: string;
  tenant_name?: string;
  tenant_email?: string;
}

export interface Vendor {
  id: number;
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  category: string;
  hourly_rate: number;
  insurance_policy: string;
  rating: number;
  status: 'Active' | 'Inactive' | 'Preferred';
  created_at: string;
  completed_jobs_count?: number;
}

export interface MaintenanceRequest {
  id: number;
  property_id: number;
  assigned_vendor_id?: number;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent' | 'Emergency';
  status: 'Open' | 'Scheduled' | 'In Progress' | 'Resolved' | 'Cancelled';
  estimated_cost: number;
  actual_cost: number;
  reported_date: string;
  scheduled_date?: string;
  resolved_date?: string;
  resolution_notes?: string;
  property_title?: string;
  property_address?: string;
  vendor_name?: string;
}

export interface Payment {
  id: number;
  lease_id: number;
  amount: number;
  payment_date: string;
  payment_method: string;
  transaction_reference: string;
  status: 'Completed' | 'Pending' | 'Overdue' | 'Refunded';
  category: 'Rent' | 'Security Deposit' | 'Late Fee' | 'Utility Reimbursement';
  notes: string;
  created_at: string;
  property_title?: string;
  tenant_name?: string;
}

export interface Expense {
  id: number;
  property_id: number;
  vendor_id?: number;
  title: string;
  category: 'Repairs' | 'Utilities' | 'Property Tax' | 'Insurance' | 'Landscaping' | 'Management Fee';
  amount: number;
  expense_date: string;
  invoice_number: string;
  paid_status: 'Paid' | 'Unpaid' | 'In Dispute';
  receipt_url?: string;
  created_at: string;
  property_title?: string;
  vendor_name?: string;
}

export interface Inspection {
  id: number;
  property_id: number;
  inspection_type: 'Move-in' | 'Move-out' | 'Routine Annual' | 'Safety Check' | 'Pre-lease Condition Review';
  scheduled_date: string;
  completed_date?: string;
  inspector_name: string;
  overall_condition: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  living_room_status: string;
  kitchen_status: string;
  bathrooms_status: string;
  smoke_alarms_checked: boolean;
  hvac_operational: boolean;
  notes: string;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Follow-up Required';
  created_at: string;
  property_title?: string;
}

export interface Document {
  id: number;
  property_id?: number;
  tenant_id?: number;
  title: string;
  doc_type: 'Lease Agreement' | 'Inspection Report' | 'Insurance Certificate' | 'Floorplan' | 'Notice';
  file_path: string;
  file_size_kb: number;
  uploaded_at: string;
  property_title?: string;
  tenant_name?: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  category: 'Rent Due' | 'Maintenance' | 'Lease Renewal' | 'Inspection' | 'System';
  severity: 'Info' | 'Warning' | 'Alert';
  is_read: boolean;
  created_at: string;
}

export interface FinancialSummary {
  total_revenue: number;
  total_expenses: number;
  net_operating_income: number;
  operating_expense_ratio: number;
  monthly_breakdown: Array<{
    month: string;
    revenue: number;
    expenses: number;
    net: number;
  }>;
}

export interface DashboardStats {
  total_properties: number;
  rented_properties: number;
  available_properties: number;
  maintenance_properties: number;
  occupancy_rate: number;
  total_tenants: number;
  active_leases: number;
  pending_leases: number;
  open_maintenance_tickets: number;
  urgent_tickets: number;
  total_collected_revenue: number;
  total_expenses: number;
  net_operating_income: number;
  active_vendors: number;
  upcoming_inspections: number;
  unread_notifications: number;
}
