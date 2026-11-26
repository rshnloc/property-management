"""Database models for Rental Property Management.
Uses purely generic test/demo identifiers and dummy values.
"""
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    address = Column(String)  # e.g. "101 Demo Maple St, Testville"
    property_type = Column(String)  # Apartment, Single Family, Condo, Townhouse
    rent_amount = Column(Float)
    deposit_amount = Column(Float)
    bedrooms = Column(Integer)
    bathrooms = Column(Float)
    status = Column(String, default="Available")  # Available, Rented, Maintenance
    image_url = Column(String, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    leases = relationship("Lease", back_populates="property", cascade="all, delete-orphan")
    maintenance_requests = relationship("MaintenanceRequest", back_populates="property", cascade="all, delete-orphan")

class Tenant(Base):
    __tablename__ = "tenants"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)  # Demo Tenant A, Demo Tenant B
    email = Column(String)      # tenant1@demo.test
    phone = Column(String)      # 555-0100
    emergency_contact = Column(String, default="Demo Contact - 555-0199")
    status = Column(String, default="Active")  # Active, Prospective, Former
    created_at = Column(DateTime, default=datetime.utcnow)

    leases = relationship("Lease", back_populates="tenant", cascade="all, delete-orphan")

class Lease(Base):
    __tablename__ = "leases"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    tenant_id = Column(Integer, ForeignKey("tenants.id"))
    start_date = Column(String)  # YYYY-MM-DD
    end_date = Column(String)    # YYYY-MM-DD
    monthly_rent = Column(Float)
    security_deposit = Column(Float)
    status = Column(String, default="Active")  # Active, Expired, Terminated
    created_at = Column(DateTime, default=datetime.utcnow)

    property = relationship("Property", back_populates="leases")
    tenant = relationship("Tenant", back_populates="leases")
    payments = relationship("Payment", back_populates="lease", cascade="all, delete-orphan")

class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    lease_id = Column(Integer, ForeignKey("leases.id"))
    amount = Column(Float)
    payment_date = Column(String)  # YYYY-MM-DD
    payment_method = Column(String)  # Bank Transfer, Check, Card (Demo)
    status = Column(String, default="Completed")  # Completed, Pending, Overdue
    notes = Column(String, default="Standard monthly demo rent")

    lease = relationship("Lease", back_populates="payments")

class MaintenanceRequest(Base):
    __tablename__ = "maintenance_requests"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    title = Column(String)
    description = Column(Text)
    priority = Column(String, default="Medium")  # Low, Medium, High, Urgent
    status = Column(String, default="Open")  # Open, In Progress, Resolved
    reported_date = Column(DateTime, default=datetime.utcnow)
    resolved_date = Column(DateTime, nullable=True)

    property = relationship("Property", back_populates="maintenance_requests")
