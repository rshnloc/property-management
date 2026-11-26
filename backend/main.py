"""Rental Property Management FastAPI Backend.
Operates with no external credentials or sensitive data.
"""
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from .database import engine, Base, get_db
from .models import Property, Tenant, Lease, Payment, MaintenanceRequest
from .schemas import (
    PropertyCreate, PropertyResponse,
    TenantCreate, TenantResponse,
    LeaseCreate, LeaseResponse,
    PaymentCreate, PaymentResponse,
    MaintenanceCreate, MaintenanceUpdate, MaintenanceResponse,
    DashboardStats
)
from .seed import seed_database

# Initialize database schema and demo data
Base.metadata.create_all(bind=engine)
seed_database()

app = FastAPI(
    title="Rental Property Management API",
    description="API for managing properties, tenants, leases, payments, and maintenance requests.",
    version="1.0.0"
)

# Enable CORS for local development frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Dashboard Stats ---
@app.get("/api/dashboard", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total_props = db.query(Property).count()
    rented_props = db.query(Property).filter(Property.status == "Rented").count()
    available_props = db.query(Property).filter(Property.status == "Available").count()
    total_tenants = db.query(Tenant).count()
    active_leases = db.query(Lease).filter(Lease.status == "Active").count()
    pending_maint = db.query(MaintenanceRequest).filter(MaintenanceRequest.status != "Resolved").count()
    
    payments = db.query(Payment).filter(Payment.status == "Completed").all()
    total_rev = sum(p.amount for p in payments)

    return DashboardStats(
        total_properties=total_props,
        rented_properties=rented_props,
        available_properties=available_props,
        total_tenants=total_tenants,
        active_leases=active_leases,
        pending_maintenance=pending_maint,
        total_collected_revenue=total_rev
    )

# --- Properties Endpoints ---
@app.get("/api/properties", response_model=List[PropertyResponse])
def get_properties(db: Session = Depends(get_db)):
    return db.query(Property).order_by(Property.id.desc()).all()

@app.post("/api/properties", response_model=PropertyResponse)
def create_property(prop: PropertyCreate, db: Session = Depends(get_db)):
    db_prop = Property(**prop.dict())
    db.add(db_prop)
    db.commit()
    db.refresh(db_prop)
    return db_prop

@app.get("/api/properties/{prop_id}", response_model=PropertyResponse)
def get_property(prop_id: int, db: Session = Depends(get_db)):
    prop = db.query(Property).filter(Property.id == prop_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    return prop

@app.delete("/api/properties/{prop_id}")
def delete_property(prop_id: int, db: Session = Depends(get_db)):
    prop = db.query(Property).filter(Property.id == prop_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    db.delete(prop)
    db.commit()
    return {"message": "Property deleted successfully"}

# --- Tenants Endpoints ---
@app.get("/api/tenants", response_model=List[TenantResponse])
def get_tenants(db: Session = Depends(get_db)):
    return db.query(Tenant).order_by(Tenant.id.desc()).all()

@app.post("/api/tenants", response_model=TenantResponse)
def create_tenant(tenant: TenantCreate, db: Session = Depends(get_db)):
    db_tenant = Tenant(**tenant.dict())
    db.add(db_tenant)
    db.commit()
    db.refresh(db_tenant)
    return db_tenant

@app.delete("/api/tenants/{tenant_id}")
def delete_tenant(tenant_id: int, db: Session = Depends(get_db)):
    tenant = db.query(Tenant).filter(Tenant.id == tenant_id).first()
    if not tenant:
        raise HTTPException(status_code=404, detail="Tenant not found")
    db.delete(tenant)
    db.commit()
    return {"message": "Tenant deleted successfully"}

# --- Leases Endpoints ---
@app.get("/api/leases", response_model=List[LeaseResponse])
def get_leases(db: Session = Depends(get_db)):
    leases = db.query(Lease).all()
    res = []
    for l in leases:
        item = LeaseResponse(
            id=l.id,
            property_id=l.property_id,
            tenant_id=l.tenant_id,
            start_date=l.start_date,
            end_date=l.end_date,
            monthly_rent=l.monthly_rent,
            security_deposit=l.security_deposit,
            status=l.status,
            created_at=l.created_at,
            property_title=l.property.title if l.property else "Unknown",
            tenant_name=l.tenant.full_name if l.tenant else "Unknown"
        )
        res.append(item)
    return res

@app.post("/api/leases", response_model=LeaseResponse)
def create_lease(lease: LeaseCreate, db: Session = Depends(get_db)):
    db_lease = Lease(**lease.dict())
    db.add(db_lease)
    
    # Update property status to Rented
    prop = db.query(Property).filter(Property.id == lease.property_id).first()
    if prop:
        prop.status = "Rented"
        
    db.commit()
    db.refresh(db_lease)
    
    return LeaseResponse(
        id=db_lease.id,
        property_id=db_lease.property_id,
        tenant_id=db_lease.tenant_id,
        start_date=db_lease.start_date,
        end_date=db_lease.end_date,
        monthly_rent=db_lease.monthly_rent,
        security_deposit=db_lease.security_deposit,
        status=db_lease.status,
        created_at=db_lease.created_at,
        property_title=db_lease.property.title if db_lease.property else "Unknown",
        tenant_name=db_lease.tenant.full_name if db_lease.tenant else "Unknown"
    )

# --- Payments Endpoints ---
@app.get("/api/payments", response_model=List[PaymentResponse])
def get_payments(db: Session = Depends(get_db)):
    payments = db.query(Payment).order_by(Payment.id.desc()).all()
    res = []
    for p in payments:
        prop_title = p.lease.property.title if p.lease and p.lease.property else "N/A"
        tenant_name = p.lease.tenant.full_name if p.lease and p.lease.tenant else "N/A"
        res.append(PaymentResponse(
            id=p.id,
            lease_id=p.lease_id,
            amount=p.amount,
            payment_date=p.payment_date,
            payment_method=p.payment_method,
            status=p.status,
            notes=p.notes,
            property_title=prop_title,
            tenant_name=tenant_name
        ))
    return res

@app.post("/api/payments", response_model=PaymentResponse)
def create_payment(payment: PaymentCreate, db: Session = Depends(get_db)):
    db_payment = Payment(**payment.dict())
    db.add(db_payment)
    db.commit()
    db.refresh(db_payment)
    
    prop_title = db_payment.lease.property.title if db_payment.lease and db_payment.lease.property else "N/A"
    tenant_name = db_payment.lease.tenant.full_name if db_payment.lease and db_payment.lease.tenant else "N/A"
    
    return PaymentResponse(
        id=db_payment.id,
        lease_id=db_payment.lease_id,
        amount=db_payment.amount,
        payment_date=db_payment.payment_date,
        payment_method=db_payment.payment_method,
        status=db_payment.status,
        notes=db_payment.notes,
        property_title=prop_title,
        tenant_name=tenant_name
    )

# --- Maintenance Requests Endpoints ---
@app.get("/api/maintenance", response_model=List[MaintenanceResponse])
def get_maintenance_requests(db: Session = Depends(get_db)):
    reqs = db.query(MaintenanceRequest).order_by(MaintenanceRequest.id.desc()).all()
    res = []
    for r in reqs:
        prop_title = r.property.title if r.property else "Unknown"
        res.append(MaintenanceResponse(
            id=r.id,
            property_id=r.property_id,
            title=r.title,
            description=r.description,
            priority=r.priority,
            status=r.status,
            reported_date=r.reported_date,
            resolved_date=r.resolved_date,
            property_title=prop_title
        ))
    return res

@app.post("/api/maintenance", response_model=MaintenanceResponse)
def create_maintenance_request(req: MaintenanceCreate, db: Session = Depends(get_db)):
    db_req = MaintenanceRequest(**req.dict())
    db.add(db_req)
    db.commit()
    db.refresh(db_req)
    
    prop_title = db_req.property.title if db_req.property else "Unknown"
    return MaintenanceResponse(
        id=db_req.id,
        property_id=db_req.property_id,
        title=db_req.title,
        description=db_req.description,
        priority=db_req.priority,
        status=db_req.status,
        reported_date=db_req.reported_date,
        resolved_date=db_req.resolved_date,
        property_title=prop_title
    )

@app.patch("/api/maintenance/{req_id}/status")
def update_maintenance_status(req_id: int, update: MaintenanceUpdate, db: Session = Depends(get_db)):
    req = db.query(MaintenanceRequest).filter(MaintenanceRequest.id == req_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Maintenance request not found")
    if update.status:
        req.status = update.status
    if update.priority:
        req.priority = update.priority
    db.commit()
    return {"message": "Status updated successfully", "status": req.status}
