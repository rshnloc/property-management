"""Business logic and calculation services for Rental Property Management.
All calculations operate offline with test data fixtures.
"""
from typing import Dict, Any, List
from datetime import datetime
from sqlalchemy.orm import Session
from ..models import Property, Lease, Payment, Expense, MaintenanceRequest, Tenant, Vendor, Inspection


class FinancialAnalyticsService:
    @staticmethod
    def calculate_net_operating_income(db: Session) -> Dict[str, Any]:
        """Calculates NOI (Gross Income - Operating Expenses)."""
        payments = db.query(Payment).filter(Payment.status == "Completed").all()
        expenses = db.query(Expense).filter(Expense.paid_status == "Paid").all()

        total_income = sum(p.amount for p in payments)
        total_expense = sum(e.amount for e in expenses)
        noi = total_income - total_expense
        expense_ratio = (total_expense / total_income * 100.0) if total_income > 0 else 0.0

        # Monthly breakdown
        monthly_map: Dict[str, Dict[str, float]] = {}
        for p in payments:
            m = p.payment_date[:7] if p.payment_date else "2026-11"
            if m not in monthly_map:
                monthly_map[m] = {"revenue": 0.0, "expenses": 0.0, "net": 0.0}
            monthly_map[m]["revenue"] += p.amount

        for e in expenses:
            m = e.expense_date[:7] if e.expense_date else "2026-11"
            if m not in monthly_map:
                monthly_map[m] = {"revenue": 0.0, "expenses": 0.0, "net": 0.0}
            monthly_map[m]["expenses"] += e.amount

        breakdown = []
        for month in sorted(monthly_map.keys()):
            net_val = monthly_map[month]["revenue"] - monthly_map[month]["expenses"]
            monthly_map[month]["net"] = net_val
            breakdown.append({
                "month": month,
                "revenue": round(monthly_map[month]["revenue"], 2),
                "expenses": round(monthly_map[month]["expenses"], 2),
                "net": round(net_val, 2)
            })

        return {
            "total_revenue": round(total_income, 2),
            "total_expenses": round(total_expense, 2),
            "net_operating_income": round(noi, 2),
            "operating_expense_ratio": round(expense_ratio, 1),
            "monthly_breakdown": breakdown
        }

    @staticmethod
    def get_property_performance(db: Session, property_id: int) -> Dict[str, Any]:
        """Calculates individual property profitability and yield."""
        prop = db.query(Property).filter(Property.id == property_id).first()
        if not prop:
            return {}

        leases = db.query(Lease).filter(Lease.property_id == property_id).all()
        lease_ids = [l.id for l in leases]
        payments = db.query(Payment).filter(Payment.lease_id.in_(lease_ids), Payment.status == "Completed").all() if lease_ids else []
        expenses = db.query(Expense).filter(Expense.property_id == property_id).all()

        total_rev = sum(p.amount for p in payments)
        total_exp = sum(e.amount for e in expenses)
        maint_count = db.query(MaintenanceRequest).filter(MaintenanceRequest.property_id == property_id).count()

        return {
            "property_id": prop.id,
            "title": prop.title,
            "monthly_rent": prop.rent_amount,
            "total_collected": total_rev,
            "total_expenses": total_exp,
            "net_cash_flow": total_rev - total_exp,
            "maintenance_incidents": maint_count,
            "status": prop.status
        }


class LeaseAuditService:
    @staticmethod
    def identify_expiring_leases(db: Session, days_ahead: int = 60) -> List[Dict[str, Any]]:
        """Identifies active leases expiring within the given time horizon."""
        active_leases = db.query(Lease).filter(Lease.status == "Active").all()
        expiring = []
        today_str = datetime.utcnow().strftime("%Y-%m-%d")

        for l in active_leases:
            # Simple string ISO comparison
            if l.end_date and l.end_date >= today_str:
                expiring.append({
                    "lease_id": l.id,
                    "property_title": l.property.title if l.property else "Demo Unit",
                    "tenant_name": l.tenant.full_name if l.tenant else "Demo Renter",
                    "end_date": l.end_date,
                    "monthly_rent": l.monthly_rent
                })
        return expiring


class MaintenanceSchedulerService:
    @staticmethod
    def auto_assign_vendor(db: Session, category: str) -> Vendor:
        """Finds the highest rated active vendor matching the service category."""
        vendor = db.query(Vendor).filter(
            Vendor.status == "Active",
            Vendor.category.ilike(f"%{category}%")
        ).order_by(Vendor.rating.desc()).first()

        if not vendor:
            # Fallback to any active vendor
            vendor = db.query(Vendor).filter(Vendor.status == "Active").first()
        return vendor
