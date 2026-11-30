"""Pydantic validation and serialization schemas for Enterprise Property Management.
All types are strictly validated. Uses mock/demo test fixtures only.
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


# --- Owner Schemas ---
class OwnerBase(BaseModel):
    full_name: str = Field(..., description="Demo owner name")
    email: str = Field(..., description="Demo owner contact email")
    phone: str = Field("555-0301", description="Demo owner phone")
    company_name: Optional[str] = "Demo Holdings LLC"
    tax_identifier: Optional[str] = "XX-XXXX999"
    remittance_address: Optional[str] = "100 Demo Corporate Way, Suite 10, Test City"
    management_fee_percentage: Optional[float] = 8.0

class OwnerCreate(OwnerBase):
    pass

class OwnerUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    company_name: Optional[str] = None
    management_fee_percentage: Optional[float] = None

class OwnerResponse(OwnerBase):
    id: int
    created_at: datetime
    properties_count: Optional[int] = 0

    class Config:
        from_attributes = True


# --- Property Schemas ---
class PropertyBase(BaseModel):
    owner_id: Optional[int] = None
    title: str
    address: str
    city: Optional[str] = "Testville"
    state: Optional[str] = "TS"
    zip_code: Optional[str] = "10001"
    property_type: str = "Apartment"
    square_feet: Optional[int] = 950
    rent_amount: float
    deposit_amount: float
    bedrooms: int
    bathrooms: float
    year_built: Optional[int] = 2018
    pet_friendly: Optional[bool] = True
    parking_spots: Optional[int] = 1
    status: Optional[str] = "Available"
    image_url: Optional[str] = ""
    amenities: Optional[str] = "Dishwasher, In-unit Laundry, Balcony, Central A/C"
    notes: Optional[str] = "Standard test unit specifications."

class PropertyCreate(PropertyBase):
    pass

class PropertyUpdate(BaseModel):
    owner_id: Optional[int] = None
    title: Optional[str] = None
    address: Optional[str] = None
    property_type: Optional[str] = None
    rent_amount: Optional[float] = None
    deposit_amount: Optional[float] = None
    bedrooms: Optional[int] = None
    bathrooms: Optional[float] = None
    status: Optional[str] = None
    image_url: Optional[str] = None
    amenities: Optional[str] = None

class PropertyResponse(PropertyBase):
    id: int
    created_at: datetime
    owner_name: Optional[str] = None
    active_tenant_name: Optional[str] = None

    class Config:
        from_attributes = True


# --- Tenant Schemas ---
class TenantBase(BaseModel):
    full_name: str
    email: str
    phone: str
    emergency_contact_name: Optional[str] = "Demo Emergency Contact 1"
    emergency_contact_phone: Optional[str] = "555-0191"
    employer_demo_name: Optional[str] = "Demo Technology Corp"
    income_level: Optional[float] = 75000.0
    credit_rating: Optional[str] = "Good (Demo 720)"
    status: Optional[str] = "Active"
    notes: Optional[str] = "Clean demo tenant background record."

class TenantCreate(TenantBase):
    pass

class TenantUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    emergency_contact_name: Optional[str] = None
    emergency_contact_phone: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None

class TenantResponse(TenantBase):
    id: int
    created_at: datetime
    current_lease_id: Optional[int] = None
    current_property_title: Optional[str] = None

    class Config:
        from_attributes = True


# --- Lease Schemas ---
class LeaseBase(BaseModel):
    property_id: int
    tenant_id: int
    start_date: str
    end_date: str
    monthly_rent: float
    security_deposit: float
    late_fee_days: Optional[int] = 5
    late_fee_amount: Optional[float] = 50.0
    terms_summary: Optional[str] = "Standard 12-month demo residential lease agreement."
    status: Optional[str] = "Active"

class LeaseCreate(LeaseBase):
    pass

class LeaseUpdate(BaseModel):
    end_date: Optional[str] = None
    monthly_rent: Optional[float] = None
    security_deposit: Optional[float] = None
    status: Optional[str] = None

class LeaseResponse(LeaseBase):
    id: int
    created_at: datetime
    property_title: Optional[str] = None
    property_address: Optional[str] = None
    tenant_name: Optional[str] = None
    tenant_email: Optional[str] = None

    class Config:
        from_attributes = True


# --- Vendor Schemas ---
class VendorBase(BaseModel):
    company_name: str
    contact_person: Optional[str] = "Demo Vendor Rep"
    email: Optional[str] = "vendor1@service.demo.test"
    phone: Optional[str] = "555-0401"
    category: str = "General Maintenance"
    hourly_rate: Optional[float] = 85.0
    insurance_policy: Optional[str] = "POL-DEMO-9900"
    rating: Optional[float] = 4.8
    status: Optional[str] = "Active"

class VendorCreate(VendorBase):
    pass

class VendorUpdate(BaseModel):
    company_name: Optional[str] = None
    contact_person: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    category: Optional[str] = None
    hourly_rate: Optional[float] = None
    status: Optional[str] = None

class VendorResponse(VendorBase):
    id: int
    created_at: datetime
    completed_jobs_count: Optional[int] = 0

    class Config:
        from_attributes = True


# --- Maintenance Request Schemas ---
class MaintenanceBase(BaseModel):
    property_id: int
    assigned_vendor_id: Optional[int] = None
    title: str
    description: str
    priority: Optional[str] = "Medium"
    status: Optional[str] = "Open"
    estimated_cost: Optional[float] = 0.0
    actual_cost: Optional[float] = 0.0
    scheduled_date: Optional[datetime] = None
    resolution_notes: Optional[str] = ""

class MaintenanceCreate(MaintenanceBase):
    pass

class MaintenanceUpdate(BaseModel):
    assigned_vendor_id: Optional[int] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    actual_cost: Optional[float] = None
    scheduled_date: Optional[datetime] = None
    resolved_date: Optional[datetime] = None
    resolution_notes: Optional[str] = None

class MaintenanceResponse(MaintenanceBase):
    id: int
    reported_date: datetime
    resolved_date: Optional[datetime] = None
    property_title: Optional[str] = None
    property_address: Optional[str] = None
    vendor_name: Optional[str] = None

    class Config:
        from_attributes = True


# --- Payment Schemas ---
class PaymentBase(BaseModel):
    lease_id: int
    amount: float
    payment_date: str
    payment_method: Optional[str] = "Demo Electronic Transfer"
    transaction_reference: Optional[str] = "DEMO-TX-1000"
    status: Optional[str] = "Completed"
    category: Optional[str] = "Rent"
    notes: Optional[str] = "Regular monthly rental payment."

class PaymentCreate(PaymentBase):
    pass

class PaymentResponse(PaymentBase):
    id: int
    created_at: datetime
    property_title: Optional[str] = None
    tenant_name: Optional[str] = None

    class Config:
        from_attributes = True


# --- Expense Schemas ---
class ExpenseBase(BaseModel):
    property_id: int
    vendor_id: Optional[int] = None
    title: str
    category: str = "Repairs"
    amount: float
    expense_date: str
    invoice_number: Optional[str] = "INV-DEMO-001"
    paid_status: Optional[str] = "Paid"
    receipt_url: Optional[str] = ""

class ExpenseCreate(ExpenseBase):
    pass

class ExpenseResponse(ExpenseBase):
    id: int
    created_at: datetime
    property_title: Optional[str] = None
    vendor_name: Optional[str] = None

    class Config:
        from_attributes = True


# --- Inspection Schemas ---
class InspectionBase(BaseModel):
    property_id: int
    inspection_type: str = "Routine Annual"
    scheduled_date: str
    completed_date: Optional[str] = None
    inspector_name: Optional[str] = "Demo Inspector Staff"
    overall_condition: Optional[str] = "Excellent"
    living_room_status: Optional[str] = "Pass"
    kitchen_status: Optional[str] = "Pass"
    bathrooms_status: Optional[str] = "Pass"
    smoke_alarms_checked: Optional[bool] = True
    hvac_operational: Optional[bool] = True
    notes: Optional[str] = "Unit verified clean and compliant with safety codes."
    status: Optional[str] = "Completed"

class InspectionCreate(InspectionBase):
    pass

class InspectionUpdate(BaseModel):
    overall_condition: Optional[str] = None
    status: Optional[str] = None
    completed_date: Optional[str] = None
    notes: Optional[str] = None

class InspectionResponse(InspectionBase):
    id: int
    created_at: datetime
    property_title: Optional[str] = None

    class Config:
        from_attributes = True


# --- Document Schemas ---
class DocumentBase(BaseModel):
    property_id: Optional[int] = None
    tenant_id: Optional[int] = None
    title: str
    doc_type: str = "Lease Agreement"
    file_path: Optional[str] = "/documents/demo-specimen.pdf"
    file_size_kb: Optional[int] = 240

class DocumentCreate(DocumentBase):
    pass

class DocumentResponse(DocumentBase):
    id: int
    uploaded_at: datetime
    property_title: Optional[str] = None
    tenant_name: Optional[str] = None

    class Config:
        from_attributes = True


# --- Notification Schemas ---
class NotificationBase(BaseModel):
    title: str
    message: str
    category: Optional[str] = "System"
    severity: Optional[str] = "Info"
    is_read: Optional[bool] = False

class NotificationCreate(NotificationBase):
    pass

class NotificationResponse(NotificationBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# --- Analytics & Dashboard Schemas ---
class FinancialSummary(BaseModel):
    total_revenue: float
    total_expenses: float
    net_operating_income: float
    operating_expense_ratio: float
    monthly_breakdown: List[dict]

class DashboardStats(BaseModel):
    total_properties: int
    rented_properties: int
    available_properties: int
    maintenance_properties: int
    occupancy_rate: float
    total_tenants: int
    active_leases: int
    pending_leases: int
    open_maintenance_tickets: int
    urgent_tickets: int
    total_collected_revenue: float
    total_expenses: float
    net_operating_income: float
    active_vendors: int
    upcoming_inspections: int
    unread_notifications: int
