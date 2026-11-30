"""Comprehensive demo seed data for Rental Property Management.
All entities strictly utilize demo/test values with zero real personal data or credentials.
"""
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from .database import SessionLocal, engine, Base
from .models import (
    Owner, Property, Tenant, Lease, Vendor,
    MaintenanceRequest, Payment, Expense, Inspection,
    Document, Notification
)


def seed_database():
    Base.metadata.create_all(bind=engine)
    db: Session = SessionLocal()

    # Re-seed check
    if db.query(Owner).first():
        db.close()
        return

    # 1. Seed Property Owners
    owner1 = Owner(
        full_name="Demo Owner Alpha",
        email="owner.alpha@demo.test",
        phone="555-0301",
        company_name="Apex Real Estate Holdings (Demo)",
        management_fee_percentage=8.0,
        remittance_address="100 Demo Corporate Way, Suite 10, Test City"
    )
    owner2 = Owner(
        full_name="Demo Owner Beta",
        email="owner.beta@demo.test",
        phone="555-0302",
        company_name="Summit Property Trust (Demo)",
        management_fee_percentage=7.5,
        remittance_address="200 Mock Finance Blvd, Floor 4, Testville"
    )
    db.add_all([owner1, owner2])
    db.commit()

    # 2. Seed Vendors
    vendor_plumber = Vendor(
        company_name="Demo FastFlow Plumbing Services",
        contact_person="Demo Master Plumber",
        email="service@fastflow.demo.test",
        phone="555-0401",
        category="Plumbing",
        hourly_rate=90.0,
        insurance_policy="POL-DEMO-PLUMB-01",
        rating=4.9,
        status="Active"
    )
    vendor_hvac = Vendor(
        company_name="Demo ArcticBreeze HVAC & Air",
        contact_person="Demo HVAC Tech",
        email="support@arcticbreeze.demo.test",
        phone="555-0402",
        category="HVAC",
        hourly_rate=95.0,
        insurance_policy="POL-DEMO-HVAC-02",
        rating=4.8,
        status="Active"
    )
    vendor_electric = Vendor(
        company_name="Demo SparkLine Electric Solutions",
        contact_person="Demo Lead Electrician",
        email="repairs@sparkline.demo.test",
        phone="555-0403",
        category="Electrical",
        hourly_rate=100.0,
        insurance_policy="POL-DEMO-ELEC-03",
        rating=4.7,
        status="Active"
    )
    vendor_landscaping = Vendor(
        company_name="Demo GreenHaven Landscaping",
        contact_person="Demo Grounds Supervisor",
        email="info@greenhaven.demo.test",
        phone="555-0404",
        category="Landscaping",
        hourly_rate=65.0,
        insurance_policy="POL-DEMO-GREEN-04",
        rating=4.6,
        status="Active"
    )
    db.add_all([vendor_plumber, vendor_hvac, vendor_electric, vendor_landscaping])
    db.commit()

    # 3. Seed Properties
    properties = [
        Property(
            owner_id=owner1.id,
            title="Sunnyvale Garden Apartment 2B",
            address="101 Demo Elm Street, Apt 2B, Testville, TS 10001",
            city="Testville",
            state="TS",
            zip_code="10001",
            property_type="Apartment",
            square_feet=850,
            rent_amount=1650.0,
            deposit_amount=1650.0,
            bedrooms=2,
            bathrooms=1.5,
            year_built=2019,
            pet_friendly=True,
            parking_spots=1,
            status="Rented",
            image_url="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&auto=format&fit=crop&q=80",
            amenities="Dishwasher, In-unit Laundry, Balcony, Central Heating",
            notes="Renovated demo unit with stainless steel appliances."
        ),
        Property(
            owner_id=owner1.id,
            title="Maple Grove Family Residence",
            address="404 Sample Maple Lane, Testville, TS 10002",
            city="Testville",
            state="TS",
            zip_code="10002",
            property_type="Single Family",
            square_feet=1850,
            rent_amount=2400.0,
            deposit_amount=2400.0,
            bedrooms=3,
            bathrooms=2.0,
            year_built=2015,
            pet_friendly=True,
            parking_spots=2,
            status="Rented",
            image_url="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=80",
            amenities="Fenced Yard, Two-Car Garage, Fireplace, Modern Kitchen",
            notes="Spacious suburban single-family home."
        ),
        Property(
            owner_id=owner2.id,
            title="Highland Vista Modern Condo 5A",
            address="789 Mock Ridge Blvd, Suite 5A, Test City, TS 10003",
            city="Test City",
            state="TS",
            zip_code="10003",
            property_type="Condo",
            square_feet=920,
            rent_amount=1950.0,
            deposit_amount=2000.0,
            bedrooms=1,
            bathrooms=1.0,
            year_built=2021,
            pet_friendly=False,
            parking_spots=1,
            status="Available",
            image_url="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&auto=format&fit=crop&q=80",
            amenities="Rooftop Deck, Fitness Center, Concierge, Floor-to-ceiling Windows",
            notes="Downtown high-rise luxury condo with panoramic skyline views."
        ),
        Property(
            owner_id=owner2.id,
            title="Riverside Townhouse 14",
            address="1200 Fake River Road, Unit 14, Testville, TS 10004",
            city="Testville",
            state="TS",
            zip_code="10004",
            property_type="Townhouse",
            square_feet=1450,
            rent_amount=2200.0,
            deposit_amount=2200.0,
            bedrooms=3,
            bathrooms=2.5,
            year_built=2017,
            pet_friendly=True,
            parking_spots=2,
            status="Available",
            image_url="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=80",
            amenities="Attached Garage, Private Patio, Community Pool",
            notes="Three-story contemporary townhouse bordering park trail."
        ),
        Property(
            owner_id=owner1.id,
            title="Pinecrest Studio Loft 302",
            address="330 Example Pine Way, Test City, TS 10005",
            city="Test City",
            state="TS",
            zip_code="10005",
            property_type="Studio",
            square_feet=550,
            rent_amount=1250.0,
            deposit_amount=1250.0,
            bedrooms=1,
            bathrooms=1.0,
            year_built=2020,
            pet_friendly=False,
            parking_spots=0,
            status="Maintenance",
            image_url="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&auto=format&fit=crop&q=80",
            amenities="Exposed Brick, High Ceilings, Keyless Entry",
            notes="Urban studio undergoing scheduled HVAC valve servicing."
        )
    ]
    db.add_all(properties)
    db.commit()

    # 4. Seed Tenants
    tenant1 = Tenant(
        full_name="Alex Demo-Renter",
        email="alex.demo@example.test",
        phone="555-0101",
        emergency_contact_name="Demo Emergency Contact 1",
        emergency_contact_phone="555-0191",
        employer_demo_name="Demo Technology Group",
        income_level=78000.0,
        credit_rating="Excellent (Demo 740)",
        status="Active",
        notes="Consistently pays rent on time."
    )
    tenant2 = Tenant(
        full_name="Jordan Sample-Tenant",
        email="jordan.sample@example.test",
        phone="555-0102",
        emergency_contact_name="Demo Emergency Contact 2",
        emergency_contact_phone="555-0192",
        employer_demo_name="Demo Health Solutions",
        income_level=92000.0,
        credit_rating="Good (Demo 710)",
        status="Active",
        notes="Long-term demo tenant."
    )
    tenant3 = Tenant(
        full_name="Taylor Test-Occupant",
        email="taylor.test@example.test",
        phone="555-0103",
        emergency_contact_name="Demo Emergency Contact 3",
        emergency_contact_phone="555-0193",
        employer_demo_name="Demo Design Studio",
        income_level=64000.0,
        credit_rating="Good (Demo 695)",
        status="Prospective",
        notes="Applied for Highland Vista Condo."
    )
    db.add_all([tenant1, tenant2, tenant3])
    db.commit()

    # 5. Seed Leases
    lease1 = Lease(
        property_id=properties[0].id,
        tenant_id=tenant1.id,
        start_date="2026-01-01",
        end_date="2026-12-31",
        monthly_rent=1650.0,
        security_deposit=1650.0,
        late_fee_days=5,
        late_fee_amount=50.0,
        status="Active"
    )
    lease2 = Lease(
        property_id=properties[1].id,
        tenant_id=tenant2.id,
        start_date="2026-03-01",
        end_date="2027-02-28",
        monthly_rent=2400.0,
        security_deposit=2400.0,
        late_fee_days=5,
        late_fee_amount=75.0,
        status="Active"
    )
    db.add_all([lease1, lease2])
    db.commit()

    # 6. Seed Payments
    payments = [
        Payment(
            lease_id=lease1.id,
            amount=1650.0,
            payment_date="2026-09-01",
            payment_method="Demo Bank Transfer",
            transaction_reference="DEMO-TX-9001",
            status="Completed",
            category="Rent",
            notes="September 2026 Demo Rent Payment"
        ),
        Payment(
            lease_id=lease1.id,
            amount=1650.0,
            payment_date="2026-10-01",
            payment_method="Demo Bank Transfer",
            transaction_reference="DEMO-TX-9002",
            status="Completed",
            category="Rent",
            notes="October 2026 Demo Rent Payment"
        ),
        Payment(
            lease_id=lease1.id,
            amount=1650.0,
            payment_date="2026-11-01",
            payment_method="Demo Bank Transfer",
            transaction_reference="DEMO-TX-9003",
            status="Completed",
            category="Rent",
            notes="November 2026 Demo Rent Payment"
        ),
        Payment(
            lease_id=lease2.id,
            amount=2400.0,
            payment_date="2026-10-02",
            payment_method="Demo Electronic Check",
            transaction_reference="DEMO-TX-9004",
            status="Completed",
            category="Rent",
            notes="October 2026 Demo Rent Payment"
        ),
        Payment(
            lease_id=lease2.id,
            amount=2400.0,
            payment_date="2026-11-02",
            payment_method="Demo Electronic Check",
            transaction_reference="DEMO-TX-9005",
            status="Completed",
            category="Rent",
            notes="November 2026 Demo Rent Payment"
        )
    ]
    db.add_all(payments)
    db.commit()

    # 7. Seed Expenses
    expenses = [
        Expense(
            property_id=properties[0].id,
            vendor_id=vendor_plumber.id,
            title="Kitchen Drain Snaking & Aerator Replacement",
            category="Repairs",
            amount=180.0,
            expense_date="2026-09-15",
            invoice_number="INV-DEMO-101",
            paid_status="Paid"
        ),
        Expense(
            property_id=properties[1].id,
            vendor_id=vendor_landscaping.id,
            title="Fall Yard Clean-up & Gutter Inspection",
            category="Landscaping",
            amount=220.0,
            expense_date="2026-10-18",
            invoice_number="INV-DEMO-102",
            paid_status="Paid"
        ),
        Expense(
            property_id=properties[4].id,
            vendor_id=vendor_hvac.id,
            title="Compressor Diagnostics and Filter Upgrades",
            category="Repairs",
            amount=310.0,
            expense_date="2026-11-10",
            invoice_number="INV-DEMO-103",
            paid_status="Paid"
        ),
        Expense(
            property_id=properties[2].id,
            vendor_id=None,
            title="Municipal Water & Waste Assessment",
            category="Utilities",
            amount=95.0,
            expense_date="2026-11-05",
            invoice_number="INV-DEMO-UTIL-01",
            paid_status="Paid"
        )
    ]
    db.add_all(expenses)
    db.commit()

    # 8. Seed Maintenance Tickets
    tickets = [
        MaintenanceRequest(
            property_id=properties[0].id,
            assigned_vendor_id=vendor_plumber.id,
            title="Bathroom Vanity Faucet Aerator Slow Drip",
            description="Tenant reported a faint drip beneath the cold water valve handle.",
            priority="Low",
            status="In Progress",
            estimated_cost=120.0,
            actual_cost=0.0
        ),
        MaintenanceRequest(
            property_id=properties[4].id,
            assigned_vendor_id=vendor_hvac.id,
            title="HVAC Blower Motor Periodic Tune-up",
            description="Routine test check and air filter replacement for unit 302.",
            priority="Medium",
            status="Scheduled",
            estimated_cost=250.0,
            actual_cost=0.0
        ),
        MaintenanceRequest(
            property_id=properties[1].id,
            assigned_vendor_id=vendor_electric.id,
            title="Garage Door Sensor Re-alignment",
            description="Safety sensor intermittently stops closing motion when sun reflects.",
            priority="Low",
            status="Resolved",
            estimated_cost=150.0,
            actual_cost=140.0,
            resolution_notes="Adjusted alignment bracket and cleaned optical lenses."
        )
    ]
    db.add_all(tickets)
    db.commit()

    # 9. Seed Inspections
    inspections = [
        Inspection(
            property_id=properties[0].id,
            inspection_type="Routine Annual",
            scheduled_date="2026-10-10",
            completed_date="2026-10-10",
            inspector_name="Demo Field Inspector",
            overall_condition="Good",
            notes="Fire alarms tested functional, zero leaks observed.",
            status="Completed"
        ),
        Inspection(
            property_id=properties[2].id,
            inspection_type="Pre-lease Condition Review",
            scheduled_date="2026-12-05",
            inspector_name="Demo Field Inspector",
            overall_condition="Excellent",
            notes="Scheduled pre-tenancy walkthrough.",
            status="Scheduled"
        )
    ]
    db.add_all(inspections)
    db.commit()

    # 10. Seed Documents
    documents = [
        Document(
            property_id=properties[0].id,
            tenant_id=tenant1.id,
            title="Signed Lease Agreement 2026 - Unit 2B",
            doc_type="Lease Agreement",
            file_path="/demo_storage/leases/lease_unit_2b_2026.pdf",
            file_size_kb=340
        ),
        Document(
            property_id=properties[1].id,
            tenant_id=tenant2.id,
            title="Signed Residential Agreement - Maple Grove",
            doc_type="Lease Agreement",
            file_path="/demo_storage/leases/lease_maple_grove_2026.pdf",
            file_size_kb=380
        ),
        Document(
            property_id=properties[0].id,
            title="2026 Annual Fire & Safety Compliance Certificate",
            doc_type="Inspection Report",
            file_path="/demo_storage/inspections/safety_cert_2026.pdf",
            file_size_kb=195
        )
    ]
    db.add_all(documents)
    db.commit()

    # 11. Seed Notifications
    notifications = [
        Notification(
            title="Rent Payment Received",
            message="Payment of $1,650 received from Alex Demo-Renter for Sunnyvale Garden 2B.",
            category="Rent Due",
            severity="Info",
            is_read=True
        ),
        Notification(
            title="Lease Renewal Window Approaching",
            message="Unit 2B lease expires on 2026-12-31 (within 60 days). Renewal offer can be sent.",
            category="Lease Renewal",
            severity="Warning",
            is_read=False
        ),
        Notification(
            title="HVAC Maintenance Scheduled",
            message="Demo ArcticBreeze HVAC confirmed appointment for Pinecrest Studio 302.",
            category="Maintenance",
            severity="Info",
            is_read=False
        )
    ]
    db.add_all(notifications)
    db.commit()
    db.close()
