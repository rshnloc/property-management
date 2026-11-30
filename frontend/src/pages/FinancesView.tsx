import React, { useState } from 'react';
import {
  DollarSign, ArrowUpRight, ArrowDownRight, Plus,
  CreditCard, Receipt, Calendar, Filter
} from 'lucide-react';
import { Payment, Expense, FinancialSummary } from '../types';

interface FinancesViewProps {
  payments: Payment[];
  expenses: Expense[];
  summary: FinancialSummary | null;
  onAddPayment: () => void;
  onAddExpense: () => void;
}

export const FinancesView: React.FC<FinancesViewProps> = ({
  payments,
  expenses,
  summary,
  onAddPayment,
  onAddExpense
}) => {
  const [tab, setTab] = useState<'payments' | 'expenses'>('payments');

  return (
    <div className="module-view-container">
      <div className="view-header-strip">
        <div>
          <h2>Financial Operations & General Ledger</h2>
          <p className="text-muted">Track demo rental revenue collections, operating maintenance expenditures, and net yield.</p>
        </div>
        <div className="view-header-actions">
          <button className="btn btn-secondary" onClick={onAddExpense}>
            + Record Expense
          </button>
          <button className="btn btn-primary" onClick={onAddPayment}>
            + Log Rent Payment
          </button>
        </div>
      </div>

      {/* Financial Overview Metrics */}
      <div className="financial-kpi-bar">
        <div className="fin-kpi-card">
          <span className="fin-label">Total Revenue Collected</span>
          <div className="fin-value text-success">${summary?.total_revenue.toLocaleString() || '0'}</div>
          <span className="fin-sub">All completed demo rent entries</span>
        </div>
        <div className="fin-kpi-card">
          <span className="fin-label">Operating Expenses</span>
          <div className="fin-value text-danger">${summary?.total_expenses.toLocaleString() || '0'}</div>
          <span className="fin-sub">Repairs, inspections, landscaping</span>
        </div>
        <div className="fin-kpi-card">
          <span className="fin-label">Net Operating Income (NOI)</span>
          <div className="fin-value text-primary">${summary?.net_operating_income.toLocaleString() || '0'}</div>
          <span className="fin-sub">Operating Expense Ratio: {summary?.operating_expense_ratio || 0}%</span>
        </div>
      </div>

      {/* Ledger Sub-Tabs */}
      <div className="subtabs-bar">
        <button
          className={`subtab-btn ${tab === 'payments' ? 'active' : ''}`}
          onClick={() => setTab('payments')}
        >
          <CreditCard size={16} /> Rent Receipts Ledger ({payments.length})
        </button>
        <button
          className={`subtab-btn ${tab === 'expenses' ? 'active' : ''}`}
          onClick={() => setTab('expenses')}
        >
          <Receipt size={16} /> Operating Expenses ({expenses.length})
        </button>
      </div>

      {/* Payments Table */}
      {tab === 'payments' && (
        <div className="table-responsive-card">
          <table className="enterprise-data-table">
            <thead>
              <tr>
                <th>Property Unit</th>
                <th>Tenant</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Category</th>
                <th>Method</th>
                <th>Ref ID</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.property_title}</strong></td>
                  <td>{p.tenant_name}</td>
                  <td><strong className="text-success">+${p.amount.toLocaleString()}</strong></td>
                  <td>{p.payment_date}</td>
                  <td><span className="category-pill">{p.category}</span></td>
                  <td>{p.payment_method}</td>
                  <td><code>{p.transaction_reference}</code></td>
                  <td>
                    <span className={`status-pill status-${p.status.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Expenses Table */}
      {tab === 'expenses' && (
        <div className="table-responsive-card">
          <table className="enterprise-data-table">
            <thead>
              <tr>
                <th>Property Unit</th>
                <th>Vendor / Payee</th>
                <th>Expense Item</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Category</th>
                <th>Invoice #</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((e) => (
                <tr key={e.id}>
                  <td><strong>{e.property_title}</strong></td>
                  <td>{e.vendor_name || 'Direct Procurement'}</td>
                  <td>{e.title}</td>
                  <td><strong className="text-danger">-${e.amount.toLocaleString()}</strong></td>
                  <td>{e.expense_date}</td>
                  <td><span className="category-pill">{e.category}</span></td>
                  <td><code>{e.invoice_number}</code></td>
                  <td>
                    <span className={`status-pill status-${e.paid_status.toLowerCase()}`}>
                      {e.paid_status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
