#!/bin/bash
# Start script for Rental Property Management (PropFlow)
# No docker needed. Runs locally on Python (FastAPI) and Node/Vite (React TS).

echo "============================================="
echo " Starting PropFlow Property Management System"
echo " (Demo / Test Environment)"
echo "============================================="

# Ensure backend dependencies
source venv/bin/activate

# Launch backend in background
echo "Starting FastAPI backend on http://localhost:8000 ..."
uvicorn backend.main:app --host 127.0.0.1 --port 8000 &
BACKEND_PID=$!

# Trap Ctrl+C to terminate both servers
trap "kill $BACKEND_PID; exit" INT TERM EXIT

# Start frontend
echo "Starting React Vite frontend on http://localhost:3000 ..."
cd frontend && npm run dev -- --host
