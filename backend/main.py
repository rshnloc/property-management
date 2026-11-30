"""Enterprise Rental Property Management FastAPI Backend.
Integrates modular routers for Properties, Tenants, Leases, Finances, Maintenance, and Operations.
Operates strictly offline without credentials or live external APIs.
"""
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import engine, Base, get_db
from .models import (
    Property, Tenant, Lease, Payment, MaintenanceRequest,
    Expense, Vendor, Inspection, Notification
)
from .schemas import DashboardStats
from .seed import seed_database
from .routers import properties, tenants, leases, finances, maintenance, operations

# Initialize database schema and demo test records
Base.metadata.create_all(bind=engine)
seed_database()

app = FastAPI(
    title="PropFlow Enterprise Property Management API",
    description="Modular REST API for rental properties, leases, tenant portfolios, ledger, maintenance, and operations.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register sub-routers
app.include_router(properties.router)
app.include_router(tenants.router)
app.include_router(leases.router)
app.include_router(finances.router)
app.include_router(maintenance.router)
app.include_router(operations.router)


@app.get("/api/dashboard", response_model=DashboardStats, tags=["Dashboard"])
def get_dashboard_metrics(db: Session = Depends(get_db)):
    """Computes real-time executive dashboard KPIs."""
    total_props = db.query(Property).count()
    rented_props = db.query(Property).filter(Property.status == "Rented").count()
    avail_props = db.query(Property).filter(Property.status == "Available").count()
    maint_props = db.query(Property).filter(Property.status == "Maintenance").count()

    occupancy = (rented_props / total_props * 100.0) if total_props > 0 else 0.0
    total_tenants = db.query(Tenant).count()
    active_leases = db.query(Lease).filter(Lease.status == "Active").count()
    pending_leases = db.query(Lease).filter(Lease.status == "Pending Signature").count()

    open_maint = db.query(MaintenanceRequest).filter(MaintenanceRequest.status != "Resolved").count()
    urgent_maint = db.query(MaintenanceRequest).filter(
        MaintenanceRequest.status != "Resolved",
        MaintenanceRequest.priority.in_(["High", "Urgent", "Emergency"])
    ).count()

    payments = db.query(Payment).filter(Payment.status == "Completed").all()
    expenses = db.query(Expense).filter(Expense.paid_status == "Paid").all()

    total_revenue = sum(p.amount for p in payments)
    total_expenses = sum(e.amount for e in expenses)
    noi = total_revenue - total_expenses

    active_vendors = db.query(Vendor).filter(Vendor.status == "Active").count()
    upcoming_insp = db.query(Inspection).filter(Inspection.status == "Scheduled").count()
    unread_notifs = db.query(Notification).filter(Notification.is_read == False).count()

    return DashboardStats(
        total_properties=total_props,
        rented_properties=rented_props,
        available_properties=avail_props,
        maintenance_properties=maint_props,
        occupancy_rate=round(occupancy, 1),
        total_tenants=total_tenants,
        active_leases=active_leases,
        pending_leases=pending_leases,
        open_maintenance_tickets=open_maint,
        urgent_tickets=urgent_maint,
        total_collected_revenue=round(total_revenue, 2),
        total_expenses=round(total_expenses, 2),
        net_operating_income=round(noi, 2),
        active_vendors=active_vendors,
        upcoming_inspections=upcoming_insp,
        unread_notifications=unread_notifs
    )
