"""REST API Router for Leases, Tenancy Agreements, and Renewals."""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Lease, Property, Tenant
from ..schemas import LeaseCreate, LeaseUpdate, LeaseResponse

router = APIRouter(prefix="/api/leases", tags=["Leases"])


@router.get("", response_model=List[LeaseResponse])
def list_leases(
    status: Optional[str] = Query(None, description="Filter by status (Active, Expired, Terminated)"),
    db: Session = Depends(get_db)
):
    query = db.query(Lease)
    if status:
        query = query.filter(Lease.status == status)

    leases = query.order_by(Lease.id.desc()).all()
    results = []
    for l in leases:
        item = LeaseResponse(
            id=l.id,
            property_id=l.property_id,
            tenant_id=l.tenant_id,
            start_date=l.start_date,
            end_date=l.end_date,
            monthly_rent=l.monthly_rent,
            security_deposit=l.security_deposit,
            late_fee_days=l.late_fee_days,
            late_fee_amount=l.late_fee_amount,
            terms_summary=l.terms_summary,
            status=l.status,
            created_at=l.created_at,
            property_title=l.property.title if l.property else "Unknown Unit",
            property_address=l.property.address if l.property else "Unknown Address",
            tenant_name=l.tenant.full_name if l.tenant else "Unknown Renter",
            tenant_email=l.tenant.email if l.tenant else ""
        )
        results.append(item)
    return results


@router.post("", response_model=LeaseResponse)
def create_lease(lease_in: LeaseCreate, db: Session = Depends(get_db)):
    prop = db.query(Property).filter(Property.id == lease_in.property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Referenced Property does not exist")
    tenant = db.query(Tenant).filter(Tenant.id == lease_in.tenant_id).first()
    if not tenant:
        raise HTTPException(status_code=404, detail="Referenced Tenant does not exist")

    db_lease = Lease(**lease_in.dict())
    prop.status = "Rented"
    tenant.status = "Active"

    db.add(db_lease)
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
        late_fee_days=db_lease.late_fee_days,
        late_fee_amount=db_lease.late_fee_amount,
        terms_summary=db_lease.terms_summary,
        status=db_lease.status,
        created_at=db_lease.created_at,
        property_title=prop.title,
        property_address=prop.address,
        tenant_name=tenant.full_name,
        tenant_email=tenant.email
    )


@router.patch("/{lease_id}", response_model=LeaseResponse)
def update_lease(lease_id: int, update_in: LeaseUpdate, db: Session = Depends(get_db)):
    lease = db.query(Lease).filter(Lease.id == lease_id).first()
    if not lease:
        raise HTTPException(status_code=404, detail="Lease agreement not found")

    data = update_in.dict(exclude_unset=True)
    for k, v in data.items():
        setattr(lease, k, v)

    if update_in.status == "Terminated" or update_in.status == "Expired":
        prop = db.query(Property).filter(Property.id == lease.property_id).first()
        if prop:
            prop.status = "Available"

    db.commit()
    db.refresh(lease)
    return LeaseResponse(
        id=lease.id,
        property_id=lease.property_id,
        tenant_id=lease.tenant_id,
        start_date=lease.start_date,
        end_date=lease.end_date,
        monthly_rent=lease.monthly_rent,
        security_deposit=lease.security_deposit,
        late_fee_days=lease.late_fee_days,
        late_fee_amount=lease.late_fee_amount,
        terms_summary=lease.terms_summary,
        status=lease.status,
        created_at=lease.created_at,
        property_title=lease.property.title if lease.property else "",
        property_address=lease.property.address if lease.property else "",
        tenant_name=lease.tenant.full_name if lease.tenant else "",
        tenant_email=lease.tenant.email if lease.tenant else ""
    )
