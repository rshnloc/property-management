"""REST API Router for Maintenance Tickets and Contractor Dispatch."""
from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import MaintenanceRequest, Property, Vendor
from ..schemas import MaintenanceCreate, MaintenanceUpdate, MaintenanceResponse

router = APIRouter(prefix="/api/maintenance", tags=["Maintenance"])


@router.get("", response_model=List[MaintenanceResponse])
def list_maintenance(
    status: Optional[str] = Query(None, description="Open, Scheduled, In Progress, Resolved"),
    priority: Optional[str] = Query(None, description="Low, Medium, High, Urgent"),
    property_id: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(MaintenanceRequest)
    if status:
        query = query.filter(MaintenanceRequest.status == status)
    if priority:
        query = query.filter(MaintenanceRequest.priority == priority)
    if property_id:
        query = query.filter(MaintenanceRequest.property_id == property_id)

    tickets = query.order_by(MaintenanceRequest.id.desc()).all()
    results = []
    for t in tickets:
        results.append(MaintenanceResponse(
            id=t.id,
            property_id=t.property_id,
            assigned_vendor_id=t.assigned_vendor_id,
            title=t.title,
            description=t.description,
            priority=t.priority,
            status=t.status,
            estimated_cost=t.estimated_cost,
            actual_cost=t.actual_cost,
            reported_date=t.reported_date,
            scheduled_date=t.scheduled_date,
            resolved_date=t.resolved_date,
            resolution_notes=t.resolution_notes,
            property_title=t.property.title if t.property else "Demo Unit",
            property_address=t.property.address if t.property else "Demo Address",
            vendor_name=t.assigned_vendor.company_name if t.assigned_vendor else "Unassigned"
        ))
    return results


@router.post("", response_model=MaintenanceResponse)
def create_maintenance(ticket_in: MaintenanceCreate, db: Session = Depends(get_db)):
    prop = db.query(Property).filter(Property.id == ticket_in.property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Referenced Property not found")

    db_ticket = MaintenanceRequest(**ticket_in.dict())
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)

    vendor_name = "Unassigned"
    if db_ticket.assigned_vendor_id:
        v = db.query(Vendor).filter(Vendor.id == db_ticket.assigned_vendor_id).first()
        if v:
            vendor_name = v.company_name

    return MaintenanceResponse(
        id=db_ticket.id,
        property_id=db_ticket.property_id,
        assigned_vendor_id=db_ticket.assigned_vendor_id,
        title=db_ticket.title,
        description=db_ticket.description,
        priority=db_ticket.priority,
        status=db_ticket.status,
        estimated_cost=db_ticket.estimated_cost,
        actual_cost=db_ticket.actual_cost,
        reported_date=db_ticket.reported_date,
        scheduled_date=db_ticket.scheduled_date,
        resolved_date=db_ticket.resolved_date,
        resolution_notes=db_ticket.resolution_notes,
        property_title=prop.title,
        property_address=prop.address,
        vendor_name=vendor_name
    )


@router.patch("/{ticket_id}", response_model=MaintenanceResponse)
def update_maintenance(ticket_id: int, update_in: MaintenanceUpdate, db: Session = Depends(get_db)):
    ticket = db.query(MaintenanceRequest).filter(MaintenanceRequest.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Maintenance ticket not found")

    data = update_in.dict(exclude_unset=True)
    for k, v in data.items():
        setattr(ticket, k, v)

    if update_in.status == "Resolved" and not ticket.resolved_date:
        ticket.resolved_date = datetime.utcnow()

    db.commit()
    db.refresh(ticket)

    vendor_name = ticket.assigned_vendor.company_name if ticket.assigned_vendor else "Unassigned"

    return MaintenanceResponse(
        id=ticket.id,
        property_id=ticket.property_id,
        assigned_vendor_id=ticket.assigned_vendor_id,
        title=ticket.title,
        description=ticket.description,
        priority=ticket.priority,
        status=ticket.status,
        estimated_cost=ticket.estimated_cost,
        actual_cost=ticket.actual_cost,
        reported_date=ticket.reported_date,
        scheduled_date=ticket.scheduled_date,
        resolved_date=ticket.resolved_date,
        resolution_notes=ticket.resolution_notes,
        property_title=ticket.property.title if ticket.property else "Demo Unit",
        property_address=ticket.property.address if ticket.property else "Demo Address",
        vendor_name=vendor_name
    )
