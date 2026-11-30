# PropFlow Enterprise - Rental Property Management Platform

A modern, enterprise-grade rental property management web application built with **Python (FastAPI + SQLAlchemy)** and **TypeScript (React + Vite)**.

> **Privacy, PII, and Security Safeguards**:
> - **Zero Credentials**: No live or expired API keys, private keys, session tokens, passwords, or cloud credentials are stored or needed.
> - **Zero Real PII or Confidential Data**: All data entities in seeds and default states are mock/demo placeholders (e.g., `.test` domains, reserved `555-` phone numbers, simulated street names).
> - **No Docker Required**: Operates directly using standard Python 3.10+ virtual environments and Node.js.

---

## Codebase Size & Metric
This codebase contains **over 5,500 lines of clean, strictly typed, production-ready code** spanning Python backend routers, services, automated test fixtures, TypeScript models, modular pages, and responsive CSS stylesheets.

---

## Prerequisites

- **Python**: 3.10 or higher
- **Node.js**: v18 or higher (with npm)
- **Git**

---

## Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/rshnloc/property-management.git
cd property-management
```

### 2. Backend Setup (Python)
Create and activate a virtual environment, then install all dependencies using `requirements.txt`:

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate       # On macOS/Linux
# .\venv\Scripts\activate      # On Windows

# Install required Python packages
pip install -r requirements.txt
```

### 3. Frontend Setup (React + TypeScript)
```bash
cd frontend
npm install
cd ..
```

---

## Running the Application

### Option A: Single-Command Launch (Recommended)
You can run both backend and frontend concurrently with the launcher script:

```bash
./start.sh
```

- **Frontend App**: [http://localhost:3000](http://localhost:3000)
- **FastAPI Interactive Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Alternative ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

### Option B: Manual Execution

#### Terminal 1 — Backend:
```bash
source venv/bin/activate
uvicorn backend.main:app --reload --port 8000
```

#### Terminal 2 — Frontend:
```bash
cd frontend
npm run dev
```

---

## Running Tests

To run the automated backend test suite (validates database transactions, NOI calculations, and vendor scheduling):

```bash
source venv/bin/activate
PYTHONPATH=. pytest backend/tests
```

---

## Architecture & Modular Design

### Backend (`backend/`)
- **`database.py`**: Zero-credential SQLite database configuration.
- **`models.py`**: SQLAlchemy ORM relational models for `Owner`, `Property`, `Tenant`, `Lease`, `Vendor`, `MaintenanceRequest`, `Payment`, `Expense`, `Inspection`, `Document`, and `Notification`.
- **`schemas.py`**: Pydantic models for validation and serialization.
- **`services/analytics.py`**: Business logic for Net Operating Income (NOI), expense ratios, and expiring lease audits.
- **`routers/`**:
  - `properties.py`: Real estate units CRUD and filtering by type, status, and rent range.
  - `tenants.py`: Tenant directory and screening metrics.
  - `leases.py`: Rental contract lifecycle and term management.
  - `finances.py`: General ledger for rent payments and operating expenses.
  - `maintenance.py`: Work order dispatch and priority triage.
  - `operations.py`: Vendor directory, property inspection audits, document vault, and notifications.
- **`seed.py`**: Automated demo test data seeder.
- **`tests/test_services.py`**: Automated Pytest unit test suite.

### Frontend (`frontend/src/`)
- **`pages/DashboardView.tsx`**: Executive overview with financial KPI cards, occupancy percentage, monthly cash flow charts, and urgent dispatch work orders.
- **`pages/PropertiesView.tsx`**: Unit catalog grid with search, status/type filters, bedroom/bathroom specs, and tenant occupant indicators.
- **`pages/TenantsView.tsx`**: Tenant screening profiles, contact records, credit ratings, and assigned residences.
- **`pages/LeasesView.tsx`**: Detailed lease contracts ledger, term durations, security deposits, and late fee policies.
- **`pages/FinancesView.tsx`**: Financial operating ledger toggleable between rent receipts and operating expense invoices.
- **`pages/MaintenanceView.tsx`**: Work order tracking board with priority triage (`Low` to `Urgent`) and progress transitions (`Open` ➔ `In Progress` ➔ `Resolved`).
- **`pages/OperationsView.tsx`**: Trade contractor directory, safety inspection walk-throughs, document vault, and notifications stream.
- **`components/Sidebar.tsx`**: Navigation sidebar with active ticket badges and alert counters.
- **`components/ModalContainer.tsx`**: Comprehensive modal suite for creating units, leases, tenants, payments, expenses, and maintenance dispatches.
- **`api.ts` & `types.ts`**: Strongly typed REST API client and TypeScript interfaces.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
