"""REST API Router for Financial Ledgers: Payments, Expenses, and Operating Margins."""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Payment, Expense, Lease, Property, Vendor
from ..schemas import (
    PaymentCreate, PaymentResponse,
    ExpenseCreate, ExpenseResponse,
    FinancialSummary
)
from ..services.analytics import FinancialAnalyticsService

router = APIRouter(prefix="/api/finances", tags=["Finances & Ledger"])


@router.get("/summary", response_model=FinancialSummary)
def get_financial_summary(db: Session = Depends(get_db)):
    return FinancialAnalyticsService.calculate_net_operating_income(db)


# --- Payments ---
@router.get("/payments", response_model=List[PaymentResponse])
def list_payments(
    status: Optional[str] = Query(None, description="Completed, Pending, Overdue"),
    category: Optional[str] = Query(None, description="Rent, Deposit, Late Fee"),
    db: Session = Depends(get_db)
):
    query = db.query(Payment)
    if status:
        query = query.filter(Payment.status == status)
    if category:
        query = query.filter(Payment.category == category)

    payments = query.order_by(Payment.id.desc()).all()
    results = []
    for p in payments:
        prop_title = p.lease.property.title if p.lease and p.lease.property else "Demo Unit"
        tenant_name = p.lease.tenant.full_name if p.lease and p.lease.tenant else "Demo Renter"
        results.append(PaymentResponse(
            id=p.id,
            lease_id=p.lease_id,
            amount=p.amount,
            payment_date=p.payment_date,
            payment_method=p.payment_method,
            transaction_reference=p.transaction_reference,
            status=p.status,
            category=p.category,
            notes=p.notes,
            created_at=p.created_at,
            property_title=prop_title,
            tenant_name=tenant_name
        ))
    return results


@router.post("/payments", response_model=PaymentResponse)
def create_payment(payment_in: PaymentCreate, db: Session = Depends(get_db)):
    lease = db.query(Lease).filter(Lease.id == payment_in.lease_id).first()
    if not lease:
        raise HTTPException(status_code=404, detail="Referenced lease not found")

    db_pay = Payment(**payment_in.dict())
    db.add(db_pay)
    db.commit()
    db.refresh(db_pay)

    return PaymentResponse(
        id=db_pay.id,
        lease_id=db_pay.lease_id,
        amount=db_pay.amount,
        payment_date=db_pay.payment_date,
        payment_method=db_pay.payment_method,
        transaction_reference=db_pay.transaction_reference,
        status=db_pay.status,
        category=db_pay.category,
        notes=db_pay.notes,
        created_at=db_pay.created_at,
        property_title=lease.property.title if lease.property else "Demo Unit",
        tenant_name=lease.tenant.full_name if lease.tenant else "Demo Renter"
    )


# --- Expenses ---
@router.get("/expenses", response_model=List[ExpenseResponse])
def list_expenses(
    property_id: Optional[int] = Query(None),
    category: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Expense)
    if property_id:
        query = query.filter(Expense.property_id == property_id)
    if category:
        query = query.filter(Expense.category == category)

    expenses = query.order_by(Expense.id.desc()).all()
    results = []
    for e in expenses:
        results.append(ExpenseResponse(
            id=e.id,
            property_id=e.property_id,
            vendor_id=e.vendor_id,
            title=e.title,
            category=e.category,
            amount=e.amount,
            expense_date=e.expense_date,
            invoice_number=e.invoice_number,
            paid_status=e.paid_status,
            receipt_url=e.receipt_url,
            created_at=e.created_at,
            property_title=e.property.title if e.property else "Demo Unit",
            vendor_name=e.vendor.company_name if e.vendor else "Direct Purchase"
        ))
    return results


@router.post("/expenses", response_model=ExpenseResponse)
def create_expense(exp_in: ExpenseCreate, db: Session = Depends(get_db)):
    prop = db.query(Property).filter(Property.id == exp_in.property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Referenced Property not found")

    db_exp = Expense(**exp_in.dict())
    db.add(db_exp)
    db.commit()
    db.refresh(db_exp)

    vendor = db.query(Vendor).filter(Vendor.id == exp_in.vendor_id).first() if exp_in.vendor_id else None

    return ExpenseResponse(
        id=db_exp.id,
        property_id=db_exp.property_id,
        vendor_id=db_exp.vendor_id,
        title=db_exp.title,
        category=db_exp.category,
        amount=db_exp.amount,
        expense_date=db_exp.expense_date,
        invoice_number=db_exp.invoice_number,
        paid_status=db_exp.paid_status,
        receipt_url=db_exp.receipt_url,
        created_at=db_exp.created_at,
        property_title=prop.title,
        vendor_name=vendor.company_name if vendor else "Direct Purchase"
    )
