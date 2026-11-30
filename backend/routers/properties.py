"""REST API Router for Property Operations."""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Property, Owner, Lease
from ..schemas import PropertyCreate, PropertyUpdate, PropertyResponse

router = APIRouter(prefix="/api/properties", tags=["Properties"])


@router.get("", response_model=List[PropertyResponse])
def list_properties(
    status: Optional[str] = Query(None, description="Filter by status"),
    prop_type: Optional[str] = Query(None, description="Filter by property type"),
    min_rent: Optional[float] = Query(None, description="Minimum monthly rent"),
    max_rent: Optional[float] = Query(None, description="Maximum monthly rent"),
    db: Session = Depends(get_db)
):
    query = db.query(Property)
    if status:
        query = query.filter(Property.status == status)
    if prop_type:
        query = query.filter(Property.property_type == prop_type)
    if min_rent is not None:
        query = query.filter(Property.rent_amount >= min_rent)
    if max_rent is not None:
        query = query.filter(Property.rent_amount <= max_rent)

    properties = query.order_by(Property.id.desc()).all()
    results = []
    for p in properties:
        owner_name = p.owner.full_name if p.owner else "Direct Management"
        active_lease = next((l for l in p.leases if l.status == "Active"), None)
        tenant_name = active_lease.tenant.full_name if active_lease and active_lease.tenant else None

        item = PropertyResponse(
            id=p.id,
            owner_id=p.owner_id,
            title=p.title,
            address=p.address,
            city=p.city,
            state=p.state,
            zip_code=p.zip_code,
            property_type=p.property_type,
            square_feet=p.square_feet,
            rent_amount=p.rent_amount,
            deposit_amount=p.deposit_amount,
            bedrooms=p.bedrooms,
            bathrooms=p.bathrooms,
            year_built=p.year_built,
            pet_friendly=p.pet_friendly,
            parking_spots=p.parking_spots,
            status=p.status,
            image_url=p.image_url,
            amenities=p.amenities,
            notes=p.notes,
            created_at=p.created_at,
            owner_name=owner_name,
            active_tenant_name=tenant_name
        )
        results.append(item)
    return results


@router.post("", response_model=PropertyResponse)
def create_property(prop_in: PropertyCreate, db: Session = Depends(get_db)):
    db_prop = Property(**prop_in.dict())
    db.add(db_prop)
    db.commit()
    db.refresh(db_prop)
    return db_prop


@router.get("/{property_id}", response_model=PropertyResponse)
def get_property(property_id: int, db: Session = Depends(get_db)):
    p = db.query(Property).filter(Property.id == property_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Property not found")
    owner_name = p.owner.full_name if p.owner else "Direct Management"
    active_lease = next((l for l in p.leases if l.status == "Active"), None)
    tenant_name = active_lease.tenant.full_name if active_lease and active_lease.tenant else None

    return PropertyResponse(
        id=p.id,
        owner_id=p.owner_id,
        title=p.title,
        address=p.address,
        city=p.city,
        state=p.state,
        zip_code=p.zip_code,
        property_type=p.property_type,
        square_feet=p.square_feet,
        rent_amount=p.rent_amount,
        deposit_amount=p.deposit_amount,
        bedrooms=p.bedrooms,
        bathrooms=p.bathrooms,
        year_built=p.year_built,
        pet_friendly=p.pet_friendly,
        parking_spots=p.parking_spots,
        status=p.status,
        image_url=p.image_url,
        amenities=p.amenities,
        notes=p.notes,
        created_at=p.created_at,
        owner_name=owner_name,
        active_tenant_name=tenant_name
    )


@router.patch("/{property_id}", response_model=PropertyResponse)
def update_property(property_id: int, update_in: PropertyUpdate, db: Session = Depends(get_db)):
    p = db.query(Property).filter(Property.id == property_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Property not found")
    update_data = update_in.dict(exclude_unset=True)
    for field, val in update_data.items():
        setattr(p, field, val)
    db.commit()
    db.refresh(p)
    return p


@router.delete("/{property_id}")
def delete_property(property_id: int, db: Session = Depends(get_db)):
    p = db.query(Property).filter(Property.id == property_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Property not found")
    db.delete(p)
    db.commit()
    return {"message": "Property unit removed successfully", "id": property_id}
