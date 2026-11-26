"""Seed sample test/demo data for properties, tenants, leases, payments, and maintenance requests.
All names, emails, addresses, and phone numbers are demonstrative/test data.
"""
from sqlalchemy.orm import Session
from .database import SessionLocal, engine, Base
from .models import Property, Tenant, Lease, Payment, MaintenanceRequest

def seed_database():
    Base.metadata.create_all(bind=engine)
    db: Session = SessionLocal()

    # Check if already seeded
    if db.query(Property).first():
        db.close()
        return

    # Seed demo properties
    properties = [
        Property(
            title="Sunnyvale Garden Apartment 2B",
            address="101 Demo Elm Street, Apt 2B, Testville, TS 10001",
            property_type="Apartment",
            rent_amount=1650.0,
            deposit_amount=1650.0,
            bedrooms=2,
            bathrooms=1.5,
            status="Rented",
            image_url="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&auto=format&fit=crop&q=80"
        ),
        Property(
            title="Maple Grove Family Residence",
            address="404 Sample Maple Lane, Testville, TS 10002",
            property_type="Single Family",
            rent_amount=2400.0,
            deposit_amount=2400.0,
            bedrooms=3,
            bathrooms=2.0,
            status="Rented",
            image_url="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=80"
        ),
        Property(
            title="Highland Vista Modern Condo 5A",
            address="789 Mock Ridge Blvd, Suite 5A, Test City, TS 10003",
            property_type="Condo",
            rent_amount=1950.0,
            deposit_amount=2000.0,
            bedrooms=1,
            bathrooms=1.0,
            status="Available",
            image_url="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&auto=format&fit=crop&q=80"
        ),
        Property(
            title="Riverside Townhouse 14",
            address="1200 Fake River Road, Unit 14, Testville, TS 10004",
            property_type="Townhouse",
            rent_amount=2200.0,
            deposit_amount=2200.0,
            bedrooms=3,
            bathrooms=2.5,
            status="Available",
            image_url="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=80"
        ),
        Property(
            title="Pinecrest Studio Loft 302",
            address="330 Example Pine Way, Test City, TS 10005",
            property_type="Studio",
            rent_amount=1250.0,
            deposit_amount=1250.0,
            bedrooms=1,
            bathrooms=1.0,
            status="Maintenance",
            image_url="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&auto=format&fit=crop&q=80"
        )
    ]
    db.add_all(properties)
    db.commit()

    # Seed demo tenants
    tenants = [
        Tenant(
            full_name="Alex Demo-Renter",
            email="alex.demo@example.test",
            phone="555-0101",
            emergency_contact="Demo Emergency Contact 1 (555-0191)",
            status="Active"
        ),
        Tenant(
            full_name="Jordan Sample-Tenant",
            email="jordan.sample@example.test",
            phone="555-0102",
            emergency_contact="Demo Emergency Contact 2 (555-0192)",
            status="Active"
        ),
        Tenant(
            full_name="Taylor Test-Occupant",
            email="taylor.test@example.test",
            phone="555-0103",
            emergency_contact="Demo Emergency Contact 3 (555-0193)",
            status="Prospective"
        )
    ]
    db.add_all(tenants)
    db.commit()

    # Seed demo leases
    leases = [
        Lease(
            property_id=1,
            tenant_id=1,
            start_date="2026-01-01",
            end_date="2026-12-31",
            monthly_rent=1650.0,
            security_deposit=1650.0,
            status="Active"
        ),
        Lease(
            property_id=2,
            tenant_id=2,
            start_date="2026-03-01",
            end_date="2027-02-28",
            monthly_rent=2400.0,
            security_deposit=2400.0,
            status="Active"
        )
    ]
    db.add_all(leases)
    db.commit()

    # Seed demo payments
    payments = [
        Payment(
            lease_id=1,
            amount=1650.0,
            payment_date="2026-10-01",
            payment_method="Demo Bank Transfer",
            status="Completed",
            notes="October 2026 Demo Rent Payment"
        ),
        Payment(
            lease_id=1,
            amount=1650.0,
            payment_date="2026-11-01",
            payment_method="Demo Bank Transfer",
            status="Completed",
            notes="November 2026 Demo Rent Payment"
        ),
        Payment(
            lease_id=2,
            amount=2400.0,
            payment_date="2026-11-02",
            payment_method="Demo Electronic Check",
            status="Completed",
            notes="November 2026 Demo Rent Payment"
        )
    ]
    db.add_all(payments)
    db.commit()

    # Seed demo maintenance requests
    maintenance = [
        MaintenanceRequest(
            property_id=1,
            title="Kitchen sink faucet drip",
            description="Faucet in the demo kitchen has a slow drip when fully shut.",
            priority="Low",
            status="In Progress"
        ),
        MaintenanceRequest(
            property_id=5,
            title="HVAC inspection & seasonal filter change",
            description="Routine test check and air filter replacement for unit 302.",
            priority="Medium",
            status="Open"
        )
    ]
    db.add_all(maintenance)
    db.commit()
    db.close()
