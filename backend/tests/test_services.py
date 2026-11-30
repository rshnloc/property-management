"""Automated Unit & Integration Test Suite for PropFlow Backend.
Validates database transactions, financial calculators, schema validations, and mock routes.
"""
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from backend.database import Base
from backend.models import Property, Tenant, Lease, Payment, Expense, Vendor, MaintenanceRequest, Inspection
from backend.services.analytics import FinancialAnalyticsService, LeaseAuditService, MaintenanceSchedulerService

TEST_DB_URL = "sqlite:///:memory:"

@pytest.fixture
def test_db():
    engine = create_engine(TEST_DB_URL, connect_args={"check_same_thread": False})
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = TestingSessionLocal()

    # Setup demo records
    prop = Property(
        title="Test Villa 10",
        address="10 Test Avenue, Suite 10, Test City",
        property_type="Single Family",
        rent_amount=2000.0,
        deposit_amount=2000.0,
        bedrooms=3,
        bathrooms=2.0,
        status="Available"
    )
    db.add(prop)
    db.commit()

    tenant = Tenant(
        full_name="Unit Test Tenant",
        email="unittest@example.test",
        phone="555-0999"
    )
    db.add(tenant)
    db.commit()

    lease = Lease(
        property_id=prop.id,
        tenant_id=tenant.id,
        start_date="2026-01-01",
        end_date="2026-12-31",
        monthly_rent=2000.0,
        security_deposit=2000.0,
        status="Active"
    )
    db.add(lease)
    db.commit()

    payment = Payment(
        lease_id=lease.id,
        amount=2000.0,
        payment_date="2026-11-01",
        status="Completed"
    )
    expense = Expense(
        property_id=prop.id,
        title="Roof Gutter Cleanout",
        category="Repairs",
        amount=300.0,
        expense_date="2026-11-04",
        paid_status="Paid"
    )
    db.add_all([payment, expense])
    db.commit()

    yield db

    db.close()
    Base.metadata.drop_all(bind=engine)


def test_property_creation(test_db):
    prop = test_db.query(Property).filter(Property.title == "Test Villa 10").first()
    assert prop is not None
    assert prop.rent_amount == 2000.0
    assert prop.bedrooms == 3


def test_financial_analytics_calculation(test_db):
    res = FinancialAnalyticsService.calculate_net_operating_income(test_db)
    assert res["total_revenue"] == 2000.0
    assert res["total_expenses"] == 300.0
    assert res["net_operating_income"] == 1700.0
    assert res["operating_expense_ratio"] == 15.0


def test_property_performance_analytics(test_db):
    prop = test_db.query(Property).first()
    perf = FinancialAnalyticsService.get_property_performance(test_db, prop.id)
    assert perf["property_id"] == prop.id
    assert perf["total_collected"] == 2000.0
    assert perf["total_expenses"] == 300.0
    assert perf["net_cash_flow"] == 1700.0


def test_lease_audit_expiring_detection(test_db):
    expiring = LeaseAuditService.identify_expiring_leases(test_db, days_ahead=90)
    assert len(expiring) >= 1
    assert expiring[0]["monthly_rent"] == 2000.0


def test_vendor_auto_assignment(test_db):
    v1 = Vendor(company_name="HVAC Best", category="HVAC", rating=4.9, status="Active")
    v2 = Vendor(company_name="HVAC Good", category="HVAC", rating=4.2, status="Active")
    test_db.add_all([v1, v2])
    test_db.commit()

    assigned = MaintenanceSchedulerService.auto_assign_vendor(test_db, "HVAC")
    assert assigned.company_name == "HVAC Best"
