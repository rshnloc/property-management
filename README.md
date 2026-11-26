# PropFlow - Rental Property Management Web Application

A full-stack rental property management web application built with **Python (FastAPI)** and **TypeScript (React + Vite)**.

> **Privacy & Security Notice**:
> This application uses only local SQLite storage without external credentials, live API keys, session tokens, passwords, or cloud services. All seeded entities use mock/demo test data (dummy names, addresses, contacts, and amounts).

---

## Architecture

- **Backend**: Python 3.10+, FastAPI, SQLAlchemy, SQLite local database, Pydantic v2.
- **Frontend**: React 18, TypeScript, Lucide Icons, Vite.
- **Containerization**: **No Docker required**; runs directly on standard Python and Node runtimes.

---

## Features

1. **Dashboard & Analytics**:
   - Total properties and portfolio occupancy percentage.
   - Total tenants and active lease agreements.
   - Financial ledger summary (total collected rent).
   - Real-time pending maintenance ticket counter.
2. **Properties Management**:
   - List and view rental units with photos, bedrooms/bathrooms count, type, and rental amounts.
   - Add new demo properties.
   - Delete/retire properties.
3. **Tenant Management**:
   - Track active and prospective demo tenants with mock emails and emergency contacts.
   - Add and remove tenants.
4. **Leases & Agreements**:
   - Associate properties with tenants, start and end dates, security deposits, and agreed monthly rent.
5. **Rent & Payment Tracking**:
   - Payment history ledger showing payment method, date, status, and associated tenant/property.
   - Record new rent payments.
6. **Maintenance & Repairs**:
   - Maintenance ticket log with priorities (Low, Medium, High, Urgent).
   - Status transitions (Open ➔ In Progress ➔ Resolved).

---

## Quick Start (One Command)

To run both backend and frontend together:

```bash
./start.sh
```

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## Manual Execution

### 1. Backend Setup
```bash
# Activate virtual environment
source venv/bin/activate

# Install requirements (already installed in venv)
pip install fastapi uvicorn pydantic sqlalchemy

# Start backend server
uvicorn backend.main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open your browser at `http://localhost:3000`.
