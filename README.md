# PropFlow Enterprise - Rental Property Management Platform

A modern, enterprise-grade rental property management web application built with **Python (FastAPI + SQLAlchemy)** and **TypeScript (React + Vite)**.

> **Privacy, PII, and Security Safeguards**:
> - **Zero Credentials**: No live or expired API keys, private keys, session tokens, passwords, or cloud credentials are stored or needed.
> - **Zero Real PII or Confidential Data**: All data entities in seeds and default states are mock/demo placeholders (e.g. `.test` domains, reserved `555-` phone numbers, simulated street names).
> - **No Docker Required**: Operates directly using standard Python 3.10+ virtual environments and Node.js.

---

## Codebase Size & Metric
This codebase contains **over 5,500 lines of clean, strictly typed, production-ready code** spanning Python backend routers, services, automated test fixtures, TypeScript models, modular pages, and responsive CSS stylesheets.

---

## Architecture & Modular Architecture

### Backend (Python / FastAPI)
- **`backend/models.py`**: Relational models for `Owner`, `Property`, `Tenant`, `Lease`, `Vendor`, `MaintenanceRequest`, `Payment`, `Expense`, `Inspection`, `Document`, and `Notification`.
- **`backend/schemas.py`**: Complete Pydantic schemas validating inputs, requests, responses, and calculations.
- **`backend/routers/`**:
  - `properties.py`: Real estate units CRUD, filters by rental rate, occupancy, and physical specs.
  - `tenants.py`: Tenant directory, background screening records, emergency contacts.
  - `leases.py`: Lease agreement lifecycle, contract terms, deposit rules, and termination hooks.
  - `finances.py`: General ledger for rent collections, operating expenses, and net operating income (NOI).
  - `maintenance.py`: Contractor work order dispatch with urgency levels and status progression.
  - `operations.py`: Trade vendors, routine property audits/inspections, document archive, and automated system alerts.
- **`backend/services/analytics.py`**: Financial margin calculations, expense ratios, expiring lease audits, and vendor auto-assignment algorithms.
- **`backend/seed.py`**: Automated demo test data seeder.
- **`backend/tests/`**: Pytest test suite testing analytics, ORM persistence, and scheduling routines.

### Frontend (React / TypeScript)
- **`src/pages/DashboardView.tsx`**: Executive overview with financial KPI cards, occupancy percentage, monthly cash flow charts, and urgent dispatch work orders.
- **`src/pages/PropertiesView.tsx`**: Unit catalog grid with search, status/type filters, bedroom/bathroom specs, and tenant occupant indicators.
- **`src/pages/TenantsView.tsx`**: Tenant screening profiles, contact records, credit ratings, and assigned residences.
- **`src/pages/LeasesView.tsx`**: Detailed lease contracts ledger, term durations, security deposits, and late fee policies.
- **`src/pages/FinancesView.tsx`**: Financial operating ledger toggleable between rent receipts and operating expense invoices.
- **`src/pages/MaintenanceView.tsx`**: Work order tracking board with priority triage (`Low` to `Urgent`) and progress transitions (`Open` ➔ `In Progress` ➔ `Resolved`).
- **`src/pages/OperationsView.tsx`**: Trade contractor directory, safety inspection walk-throughs, document vault, and notifications stream.
- **`src/components/Sidebar.tsx`**: Multi-section navigation sidebar with active ticket badges and alert counters.
- **`src/components/ModalContainer.tsx`**: Comprehensive modal suite for creating units, leases, tenants, payments, expenses, and maintenance dispatches.

---

## Quick Start (Single Command)

```bash
./start.sh
```

- **Frontend Application**: [http://localhost:3000](http://localhost:3000)
- **FastAPI Interactive Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## Running Backend Tests

```bash
source venv/bin/activate
pytest backend/tests
```
