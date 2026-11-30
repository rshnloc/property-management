import React, { useState } from 'react';
import {
  Users, Plus, Search, Trash2, Mail, Phone,
  FileCheck2, ShieldAlert, Award, Briefcase
} from 'lucide-react';
import { Tenant } from '../types';

interface TenantsViewProps {
  tenants: Tenant[];
  onAddTenant: () => void;
  onDeleteTenant: (id: number) => void;
}

export const TenantsView: React.FC<TenantsViewProps> = ({
  tenants,
  onAddTenant,
  onDeleteTenant
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = tenants.filter((t) => {
    const matchesSearch =
      t.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="module-view-container">
      <div className="view-header-strip">
        <div>
          <h2>Tenants Portfolio & Screening</h2>
          <p className="text-muted">Review demo tenant profiles, screening ratings, current leases, and emergency contacts.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddTenant}>
          <Plus size={16} /> Register Demo Tenant
        </button>
      </div>

      <div className="filter-controls-card">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search tenant name or demo email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-dropdowns">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Active">Active Tenants</option>
            <option value="Prospective">Prospective Applicants</option>
            <option value="Former">Former Residents</option>
          </select>
        </div>
      </div>

      <div className="table-responsive-card">
        <table className="enterprise-data-table">
          <thead>
            <tr>
              <th>Tenant Name</th>
              <th>Contact Details</th>
              <th>Active Lease / Residence</th>
              <th>Screening & Credit</th>
              <th>Emergency Contact</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tenant) => (
              <tr key={tenant.id}>
                <td>
                  <div className="tenant-name-cell">
                    <div className="avatar-initials">{tenant.full_name.charAt(0)}</div>
                    <div>
                      <strong>{tenant.full_name}</strong>
                      <span className="sub-label">{tenant.employer_demo_name || 'Demo Tech'}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="contact-details-cell">
                    <div><Mail size={12} /> {tenant.email}</div>
                    <div><Phone size={12} /> {tenant.phone}</div>
                  </div>
                </td>
                <td>
                  {tenant.current_property_title ? (
                    <span className="residence-badge">{tenant.current_property_title}</span>
                  ) : (
                    <span className="text-muted">No Active Lease</span>
                  )}
                </td>
                <td>
                  <div className="rating-pill">
                    <Award size={12} /> {tenant.credit_rating || 'Good (Demo 720)'}
                  </div>
                </td>
                <td>
                  <div className="emergency-cell">
                    <span>{tenant.emergency_contact_name}</span>
                    <span className="text-muted">{tenant.emergency_contact_phone}</span>
                  </div>
                </td>
                <td>
                  <span className={`status-pill status-${tenant.status.toLowerCase()}`}>
                    {tenant.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    title="Remove tenant record"
                    onClick={() => onDeleteTenant(tenant.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
