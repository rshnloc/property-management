"""REST API Router for Tenants and Tenant Profile Management."""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Tenant, Lease
from ..schemas import TenantCreate, TenantUpdate, TenantResponse

router = APIRouter(prefix="/api/tenants", tags=["Tenants"])


@router.get("", response_model=List[TenantResponse])
def list_tenants(
    status: Optional[str] = Query(None, description="Filter by status (Active, Prospective, Former)"),
    search: Optional[str] = Query(None, description="Search by name or email"),
    db: Session = Depends(get_db)
):
    query = db.query(Tenant)
    if status:
        query = query.filter(Tenant.status == status)
    if search:
        query = query.filter(
            (Tenant.full_name.ilike(f"%{search}%")) | (Tenant.email.ilike(f"%{search}%"))
        )

    tenants = query.order_by(Tenant.id.desc()).all()
    results = []
    for t in tenants:
        active_lease = next((l for l in t.leases if l.status == "Active"), None)
        lease_id = active_lease.id if active_lease else None
        prop_title = active_lease.property.title if active_lease and active_lease.property else None

        item = TenantResponse(
            id=t.id,
            full_name=t.full_name,
            email=t.email,
            phone=t.phone,
            emergency_contact_name=t.emergency_contact_name,
            emergency_contact_phone=t.emergency_contact_phone,
            employer_demo_name=t.employer_demo_name,
            income_level=t.income_level,
            credit_rating=t.credit_rating,
            status=t.status,
            notes=t.notes,
            created_at=t.created_at,
            current_lease_id=lease_id,
            current_property_title=prop_title
        )
        results.append(item)
    return results


@router.post("", response_model=TenantResponse)
def create_tenant(tenant_in: TenantCreate, db: Session = Depends(get_db)):
    db_tenant = Tenant(**tenant_in.dict())
    db.add(db_tenant)
    db.commit()
    db.refresh(db_tenant)
    return db_tenant


@router.get("/{tenant_id}", response_model=TenantResponse)
def get_tenant(tenant_id: int, db: Session = Depends(get_db)):
    t = db.query(Tenant).filter(Tenant.id == tenant_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Tenant record not found")
    active_lease = next((l for l in t.leases if l.status == "Active"), None)
    return TenantResponse(
        id=t.id,
        full_name=t.full_name,
        email=t.email,
        phone=t.phone,
        emergency_contact_name=t.emergency_contact_name,
        emergency_contact_phone=t.emergency_contact_phone,
        employer_demo_name=t.employer_demo_name,
        income_level=t.income_level,
        credit_rating=t.credit_rating,
        status=t.status,
        notes=t.notes,
        created_at=t.created_at,
        current_lease_id=active_lease.id if active_lease else None,
        current_property_title=active_lease.property.title if active_lease and active_lease.property else None
    )


@router.patch("/{tenant_id}", response_model=TenantResponse)
def update_tenant(tenant_id: int, update_in: TenantUpdate, db: Session = Depends(get_db)):
    t = db.query(Tenant).filter(Tenant.id == tenant_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Tenant record not found")
    data = update_in.dict(exclude_unset=True)
    for k, v in data.items():
        setattr(t, k, v)
    db.commit()
    db.refresh(t)
    return t


@router.delete("/{tenant_id}")
def delete_tenant(tenant_id: int, db: Session = Depends(get_db)):
    t = db.query(Tenant).filter(Tenant.id == tenant_id).first()
    if not t:
        raise HTTPException(status_code=404, detail="Tenant not found")
    db.delete(t)
    db.commit()
    return {"message": "Tenant profile deleted successfully", "id": tenant_id}
