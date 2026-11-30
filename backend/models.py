"""Comprehensive Database Models for Enterprise Rental Property Management.
Strictly adheres to demo/test data standards without real credentials, PII, or confidential materials.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Text, Boolean
from sqlalchemy.orm import relationship
from .database import Base


class Owner(Base):
    __tablename__ = "owners"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True)  # Demo Owner Alpha
    email = Column(String)  # owner.alpha@demo.test
    phone = Column(String)  # 555-0301
    company_name = Column(String, default="Demo Holdings LLC")
    tax_identifier = Column(String, default="XX-XXXX999")  # Demo masked tax id
    remittance_address = Column(String, default="100 Demo Corporate Way, Suite 10, Test City")
    management_fee_percentage = Column(Float, default=8.0)
    created_at = Column(DateTime, default=datetime.utcnow)

    properties = relationship("Property", back_populates="owner")


class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("owners.id"), nullable=True)
    title = Column(String, index=True)
    address = Column(String)  # 101 Demo Elm Street, Apt 2B, Testville
    city = Column(String, default="Testville")
    state = Column(String, default="TS")
    zip_code = Column(String, default="10001")
    property_type = Column(String)  # Apartment, Single Family, Condo, Townhouse, Studio, Commercial
    square_feet = Column(Integer, default=950)
    rent_amount = Column(Float)
    deposit_amount = Column(Float)
    bedrooms = Column(Integer)
    bathrooms = Column(Float)
    year_built = Column(Integer, default=2018)
    pet_friendly = Column(Boolean, default=True)
    parking_spots = Column(Integer, default=1)
    status = Column(String, default="Available")  # Available, Rented, Maintenance, Under Renovation
    image_url = Column(String, default="")
    amenities = Column(Text, default="Dishwasher, In-unit Laundry, Balcony, Central A/C")
    notes = Column(Text, default="Standard test unit specifications.")
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("Owner", back_populates="properties")
    leases = relationship("Lease", back_populates="property", cascade="all, delete-orphan")
    maintenance_requests = relationship("MaintenanceRequest", back_populates="property", cascade="all, delete-orphan")
    inspections = relationship("Inspection", back_populates="property", cascade="all, delete-orphan")
    expenses = relationship("Expense", back_populates="property", cascade="all, delete-orphan")
    documents = relationship("Document", back_populates="property", cascade="all, delete-orphan")


class Tenant(Base):
    __tablename__ = "tenants"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True)  # Demo Tenant A
    email = Column(String)  # tenant1@demo.test
    phone = Column(String)  # 555-0101
    emergency_contact_name = Column(String, default="Demo Emergency Contact 1")
    emergency_contact_phone = Column(String, default="555-0191")
    employer_demo_name = Column(String, default="Demo Technology Corp")
    income_level = Column(Float, default=75000.0)
    credit_rating = Column(String, default="Good (Demo 720)")
    status = Column(String, default="Active")  # Active, Prospective, Former, Evicted
    notes = Column(Text, default="Clean demo tenant background record.")
    created_at = Column(DateTime, default=datetime.utcnow)

    leases = relationship("Lease", back_populates="tenant", cascade="all, delete-orphan")
    documents = relationship("Document", back_populates="tenant", cascade="all, delete-orphan")


class Lease(Base):
    __tablename__ = "leases"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    tenant_id = Column(Integer, ForeignKey("tenants.id"))
    start_date = Column(String)  # YYYY-MM-DD
    end_date = Column(String)    # YYYY-MM-DD
    monthly_rent = Column(Float)
    security_deposit = Column(Float)
    late_fee_days = Column(Integer, default=5)
    late_fee_amount = Column(Float, default=50.0)
    terms_summary = Column(Text, default="Standard 12-month demo residential lease agreement.")
    status = Column(String, default="Active")  # Active, Expired, Terminated, Pending Signature
    created_at = Column(DateTime, default=datetime.utcnow)

    property = relationship("Property", back_populates="leases")
    tenant = relationship("Tenant", back_populates="leases")
    payments = relationship("Payment", back_populates="lease", cascade="all, delete-orphan")


class Vendor(Base):
    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String, index=True)  # Demo Plumbing & Heating LLC
    contact_person = Column(String, default="Demo Vendor Rep")
    email = Column(String, default="vendor1@service.demo.test")
    phone = Column(String, default="555-0401")
    category = Column(String)  # Plumbing, Electrical, HVAC, Landscaping, Roofing, General
    hourly_rate = Column(Float, default=85.0)
    insurance_policy = Column(String, default="POL-DEMO-9900")
    rating = Column(Float, default=4.8)
    status = Column(String, default="Active")  # Active, Inactive, Preferred
    created_at = Column(DateTime, default=datetime.utcnow)

    maintenance_requests = relationship("MaintenanceRequest", back_populates="assigned_vendor")
    expenses = relationship("Expense", back_populates="vendor")


class MaintenanceRequest(Base):
    __tablename__ = "maintenance_requests"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    assigned_vendor_id = Column(Integer, ForeignKey("vendors.id"), nullable=True)
    title = Column(String)
    description = Column(Text)
    priority = Column(String, default="Medium")  # Low, Medium, High, Urgent, Emergency
    status = Column(String, default="Open")  # Open, Scheduled, In Progress, Resolved, Cancelled
    estimated_cost = Column(Float, default=0.0)
    actual_cost = Column(Float, default=0.0)
    reported_date = Column(DateTime, default=datetime.utcnow)
    scheduled_date = Column(DateTime, nullable=True)
    resolved_date = Column(DateTime, nullable=True)
    resolution_notes = Column(Text, default="")

    property = relationship("Property", back_populates="maintenance_requests")
    assigned_vendor = relationship("Vendor", back_populates="maintenance_requests")


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    lease_id = Column(Integer, ForeignKey("leases.id"))
    amount = Column(Float)
    payment_date = Column(String)  # YYYY-MM-DD
    payment_method = Column(String, default="Demo Electronic Transfer")  # Demo Transfer, Demo Check, Demo Card
    transaction_reference = Column(String, default="DEMO-TX-1000")
    status = Column(String, default="Completed")  # Completed, Pending, Overdue, Refunded
    category = Column(String, default="Rent")  # Rent, Security Deposit, Late Fee, Utility Reimbursement
    notes = Column(String, default="Regular monthly rental payment.")
    created_at = Column(DateTime, default=datetime.utcnow)

    lease = relationship("Lease", back_populates="payments")


class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    vendor_id = Column(Integer, ForeignKey("vendors.id"), nullable=True)
    title = Column(String)
    category = Column(String)  # Repairs, Utilities, Property Tax, Insurance, Landscaping, Management Fee
    amount = Column(Float)
    expense_date = Column(String)  # YYYY-MM-DD
    invoice_number = Column(String, default="INV-DEMO-001")
    paid_status = Column(String, default="Paid")  # Paid, Unpaid, In Dispute
    receipt_url = Column(String, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    property = relationship("Property", back_populates="expenses")
    vendor = relationship("Vendor", back_populates="expenses")


class Inspection(Base):
    __tablename__ = "inspections"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    inspection_type = Column(String)  # Move-in, Move-out, Routine Annual, Safety Check
    scheduled_date = Column(String)  # YYYY-MM-DD
    completed_date = Column(String, nullable=True)
    inspector_name = Column(String, default="Demo Inspector Staff")
    overall_condition = Column(String, default="Excellent")  # Excellent, Good, Fair, Poor
    living_room_status = Column(String, default="Pass")
    kitchen_status = Column(String, default="Pass")
    bathrooms_status = Column(String, default="Pass")
    smoke_alarms_checked = Column(Boolean, default=True)
    hvac_operational = Column(Boolean, default=True)
    notes = Column(Text, default="Unit verified clean and compliant with safety codes.")
    status = Column(String, default="Completed")  # Scheduled, In Progress, Completed, Follow-up Required
    created_at = Column(DateTime, default=datetime.utcnow)

    property = relationship("Property", back_populates="inspections")


class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=True)
    tenant_id = Column(Integer, ForeignKey("tenants.id"), nullable=True)
    title = Column(String)  # e.g. "Signed Lease Agreement 2026"
    doc_type = Column(String)  # Lease, Inspection Report, Insurance Certificate, Floorplan, Notice
    file_path = Column(String, default="/documents/demo-specimen.pdf")
    file_size_kb = Column(Integer, default=240)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    property = relationship("Property", back_populates="documents")
    tenant = relationship("Tenant", back_populates="documents")


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    message = Column(Text)
    category = Column(String, default="System")  # Rent Due, Maintenance, Lease Renewal, Inspection, System
    severity = Column(String, default="Info")  # Info, Warning, Alert
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
