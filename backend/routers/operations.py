"""REST API Router for Vendors, Property Inspections, Documents, and Notifications."""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Vendor, Inspection, Document, Notification, Property
from ..schemas import (
    VendorCreate, VendorUpdate, VendorResponse,
    InspectionCreate, InspectionUpdate, InspectionResponse,
    DocumentCreate, DocumentResponse,
    NotificationCreate, NotificationResponse
)

router = APIRouter(prefix="/api/operations", tags=["Operations"])


# --- Vendors ---
@router.get("/vendors", response_model=List[VendorResponse])
def list_vendors(
    category: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Vendor)
    if category:
        query = query.filter(Vendor.category == category)
    if status:
        query = query.filter(Vendor.status == status)

    vendors = query.order_by(Vendor.rating.desc()).all()
    results = []
    for v in vendors:
        item = VendorResponse(
            id=v.id,
            company_name=v.company_name,
            contact_person=v.contact_person,
            email=v.email,
            phone=v.phone,
            category=v.category,
            hourly_rate=v.hourly_rate,
            insurance_policy=v.insurance_policy,
            rating=v.rating,
            status=v.status,
            created_at=v.created_at,
            completed_jobs_count=len(v.maintenance_requests)
        )
        results.append(item)
    return results


@router.post("/vendors", response_model=VendorResponse)
def create_vendor(vendor_in: VendorCreate, db: Session = Depends(get_db)):
    db_v = Vendor(**vendor_in.dict())
    db.add(db_v)
    db.commit()
    db.refresh(db_v)
    return db_v


# --- Inspections ---
@router.get("/inspections", response_model=List[InspectionResponse])
def list_inspections(property_id: Optional[int] = Query(None), db: Session = Depends(get_db)):
    query = db.query(Inspection)
    if property_id:
        query = query.filter(Inspection.property_id == property_id)

    inspections = query.order_by(Inspection.id.desc()).all()
    results = []
    for i in inspections:
        results.append(InspectionResponse(
            id=i.id,
            property_id=i.property_id,
            inspection_type=i.inspection_type,
            scheduled_date=i.scheduled_date,
            completed_date=i.completed_date,
            inspector_name=i.inspector_name,
            overall_condition=i.overall_condition,
            living_room_status=i.living_room_status,
            kitchen_status=i.kitchen_status,
            bathrooms_status=i.bathrooms_status,
            smoke_alarms_checked=i.smoke_alarms_checked,
            hvac_operational=i.hvac_operational,
            notes=i.notes,
            status=i.status,
            created_at=i.created_at,
            property_title=i.property.title if i.property else "Demo Unit"
        ))
    return results


@router.post("/inspections", response_model=InspectionResponse)
def create_inspection(insp_in: InspectionCreate, db: Session = Depends(get_db)):
    prop = db.query(Property).filter(Property.id == insp_in.property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Referenced Property not found")

    db_insp = Inspection(**insp_in.dict())
    db.add(db_insp)
    db.commit()
    db.refresh(db_insp)

    return InspectionResponse(
        id=db_insp.id,
        property_id=db_insp.property_id,
        inspection_type=db_insp.inspection_type,
        scheduled_date=db_insp.scheduled_date,
        completed_date=db_insp.completed_date,
        inspector_name=db_insp.inspector_name,
        overall_condition=db_insp.overall_condition,
        living_room_status=db_insp.living_room_status,
        kitchen_status=db_insp.kitchen_status,
        bathrooms_status=db_insp.bathrooms_status,
        smoke_alarms_checked=db_insp.smoke_alarms_checked,
        hvac_operational=db_insp.hvac_operational,
        notes=db_insp.notes,
        status=db_insp.status,
        created_at=db_insp.created_at,
        property_title=prop.title
    )


# --- Documents ---
@router.get("/documents", response_model=List[DocumentResponse])
def list_documents(db: Session = Depends(get_db)):
    docs = db.query(Document).order_by(Document.id.desc()).all()
    results = []
    for d in docs:
        results.append(DocumentResponse(
            id=d.id,
            property_id=d.property_id,
            tenant_id=d.tenant_id,
            title=d.title,
            doc_type=d.doc_type,
            file_path=d.file_path,
            file_size_kb=d.file_size_kb,
            uploaded_at=d.uploaded_at,
            property_title=d.property.title if d.property else None,
            tenant_name=d.tenant.full_name if d.tenant else None
        ))
    return results


@router.post("/documents", response_model=DocumentResponse)
def create_document(doc_in: DocumentCreate, db: Session = Depends(get_db)):
    db_doc = Document(**doc_in.dict())
    db.add(db_doc)
    db.commit()
    db.refresh(db_doc)

    prop = db.query(Property).filter(Property.id == db_doc.property_id).first() if db_doc.property_id else None
    return DocumentResponse(
        id=db_doc.id,
        property_id=db_doc.property_id,
        tenant_id=db_doc.tenant_id,
        title=db_doc.title,
        doc_type=db_doc.doc_type,
        file_path=db_doc.file_path,
        file_size_kb=db_doc.file_size_kb,
        uploaded_at=db_doc.uploaded_at,
        property_title=prop.title if prop else None,
        tenant_name=None
    )


# --- Notifications ---
@router.get("/notifications", response_model=List[NotificationResponse])
def list_notifications(unread_only: bool = False, db: Session = Depends(get_db)):
    q = db.query(Notification)
    if unread_only:
        q = q.filter(Notification.is_read == False)
    return q.order_by(Notification.id.desc()).all()


@router.patch("/notifications/{notif_id}/read")
def mark_notification_read(notif_id: int, db: Session = Depends(get_db)):
    n = db.query(Notification).filter(Notification.id == notif_id).first()
    if n:
        n.is_read = True
        db.commit()
    return {"status": "ok"}
