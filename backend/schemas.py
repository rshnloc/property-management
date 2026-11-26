from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# Property Schemas
class PropertyBase(BaseModel):
    title: str
    address: str
    property_type: str
    rent_amount: float
    deposit_amount: float
    bedrooms: int
    bathrooms: float
    status: Optional[str] = "Available"
    image_url: Optional[str] = ""

class PropertyCreate(PropertyBase):
    pass

class PropertyResponse(PropertyBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

# Tenant Schemas
class TenantBase(BaseModel):
    full_name: str
    email: str
    phone: str
    emergency_contact: Optional[str] = "Demo Contact - 555-0199"
    status: Optional[str] = "Active"

class TenantCreate(TenantBase):
    pass

class TenantResponse(TenantBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

# Lease Schemas
class LeaseBase(BaseModel):
    property_id: int
    tenant_id: int
    start_date: str
    end_date: str
    monthly_rent: float
    security_deposit: float
    status: Optional[str] = "Active"

class LeaseCreate(LeaseBase):
    pass

class LeaseResponse(LeaseBase):
    id: int
    created_at: datetime
    property_title: Optional[str] = None
    tenant_name: Optional[str] = None
    class Config:
        from_attributes = True

# Payment Schemas
class PaymentBase(BaseModel):
    lease_id: int
    amount: float
    payment_date: str
    payment_method: str = "Demo Transfer"
    status: Optional[str] = "Completed"
    notes: Optional[str] = ""

class PaymentCreate(PaymentBase):
    pass

class PaymentResponse(PaymentBase):
    id: int
    property_title: Optional[str] = None
    tenant_name: Optional[str] = None
    class Config:
        from_attributes = True

# Maintenance Schemas
class MaintenanceBase(BaseModel):
    property_id: int
    title: str
    description: str
    priority: Optional[str] = "Medium"
    status: Optional[str] = "Open"

class MaintenanceCreate(MaintenanceBase):
    pass

class MaintenanceUpdate(BaseModel):
    status: Optional[str] = None
    priority: Optional[str] = None

class MaintenanceResponse(MaintenanceBase):
    id: int
    reported_date: datetime
    resolved_date: Optional[datetime] = None
    property_title: Optional[str] = None
    class Config:
        from_attributes = True

# Dashboard Stats Schema
class DashboardStats(BaseModel):
    total_properties: int
    rented_properties: int
    available_properties: int
    total_tenants: int
    active_leases: int
    pending_maintenance: int
    total_collected_revenue: float
