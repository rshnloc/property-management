import React, { useState } from 'react';
import {
  FileText, Plus, Search, Calendar, DollarSign,
  AlertCircle, CheckCircle, Clock
} from 'lucide-react';
import { Lease } from '../types';

interface LeasesViewProps {
  leases: Lease[];
  onAddLease: () => void;
  onUpdateStatus?: (leaseId: number, status: string) => void;
}

export const LeasesView: React.FC<LeasesViewProps> = ({
  leases,
  onAddLease,
  onUpdateStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = leases.filter((l) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      (l.property_title || '').toLowerCase().includes(term) ||
      (l.tenant_name || '').toLowerCase().includes(term);
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="module-view-container">
      <div className="view-header-strip">
        <div>
          <h2>Lease Agreements & Tenancy Contracts</h2>
          <p className="text-muted">Manage contractual terms, monthly rental rates, security deposits, and contract renewals.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddLease}>
          <Plus size={16} /> Execute New Lease
        </button>
      </div>

      <div className="filter-controls-card">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by property unit or tenant name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-dropdowns">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Leases</option>
            <option value="Active">Active Leases</option>
            <option value="Expired">Expired</option>
            <option value="Pending Signature">Pending Signature</option>
            <option value="Terminated">Terminated</option>
          </select>
        </div>
      </div>

      <div className="table-responsive-card">
        <table className="enterprise-data-table">
          <thead>
            <tr>
              <th>Property Unit</th>
              <th>Tenant</th>
              <th>Monthly Rent</th>
              <th>Security Deposit</th>
              <th>Term Duration</th>
              <th>Status</th>
              <th>Late Fee Policy</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((lease) => (
              <tr key={lease.id}>
                <td>
                  <strong>{lease.property_title}</strong>
                  <span className="sub-label">{lease.property_address}</span>
                </td>
                <td>
                  <strong>{lease.tenant_name}</strong>
                  <span className="sub-label">{lease.tenant_email}</span>
                </td>
                <td>
                  <strong className="text-primary">${lease.monthly_rent.toLocaleString()}</strong>
                  <span className="sub-label">Due 1st of month</span>
                </td>
                <td>
                  <span>${lease.security_deposit.toLocaleString()}</span>
                </td>
                <td>
                  <div className="date-range-badge">
                    <Calendar size={12} /> {lease.start_date} → {lease.end_date}
                  </div>
                </td>
                <td>
                  <span className={`status-pill status-${lease.status.toLowerCase().replace(' ', '-')}`}>
                    {lease.status}
                  </span>
                </td>
                <td>
                  <span className="policy-note">
                    After {lease.late_fee_days || 5} days: ${lease.late_fee_amount || 50}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
