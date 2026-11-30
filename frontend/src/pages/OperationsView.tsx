import React, { useState } from 'react';
import {
  Truck, ShieldCheck, FolderLock, Bell, Plus,
  Star, Phone, Mail, Award, CheckCircle, FileText
} from 'lucide-react';
import { Vendor, Inspection, Document, Notification } from '../types';

interface OperationsViewProps {
  vendors: Vendor[];
  inspections: Inspection[];
  documents: Document[];
  notifications: Notification[];
  activeSubTab: 'vendors' | 'inspections' | 'documents' | 'notifications';
  onAddVendor: () => void;
  onAddInspection: () => void;
  onAddDocument: () => void;
  onMarkNotificationRead: (id: number) => void;
}

export const OperationsView: React.FC<OperationsViewProps> = ({
  vendors,
  inspections,
  documents,
  notifications,
  activeSubTab,
  onAddVendor,
  onAddInspection,
  onAddDocument,
  onMarkNotificationRead
}) => {
  return (
    <div className="module-view-container">
      {/* VENDORS SUBTAB */}
      {activeSubTab === 'vendors' && (
        <div>
          <div className="view-header-strip">
            <div>
              <h2>Approved Trade Vendors & Contractors</h2>
              <p className="text-muted">Licensed contractors, hourly repair rates, insurance policies, and job records.</p>
            </div>
            <button className="btn btn-primary" onClick={onAddVendor}>
              <Plus size={16} /> Onboard Vendor
            </button>
          </div>

          <div className="cards-grid">
            {vendors.map((v) => (
              <div key={v.id} className="vendor-card">
                <div className="vendor-header">
                  <div className="vendor-avatar"><Truck size={20} /></div>
                  <div>
                    <h3>{v.company_name}</h3>
                    <span className="vendor-trade">{v.category}</span>
                  </div>
                </div>

                <div className="vendor-details-list">
                  <div className="v-row">
                    <span>Contact:</span> <strong>{v.contact_person}</strong>
                  </div>
                  <div className="v-row">
                    <span>Email:</span> <code>{v.email}</code>
                  </div>
                  <div className="v-row">
                    <span>Phone:</span> <span>{v.phone}</span>
                  </div>
                  <div className="v-row">
                    <span>Hourly Rate:</span> <strong>${v.hourly_rate}/hr</strong>
                  </div>
                  <div className="v-row">
                    <span>Policy:</span> <span>{v.insurance_policy}</span>
                  </div>
                </div>

                <div className="vendor-footer">
                  <div className="rating-tag">
                    <Star size={14} fill="#f59e0b" color="#f59e0b" /> {v.rating} / 5.0
                  </div>
                  <span className={`status-pill status-${v.status.toLowerCase()}`}>{v.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INSPECTIONS SUBTAB */}
      {activeSubTab === 'inspections' && (
        <div>
          <div className="view-header-strip">
            <div>
              <h2>Property Inspections & Safety Audits</h2>
              <p className="text-muted">Walkthrough records, move-in/move-out checks, smoke alarm audits, and HVAC verifications.</p>
            </div>
            <button className="btn btn-primary" onClick={onAddInspection}>
              <Plus size={16} /> Schedule Inspection
            </button>
          </div>

          <div className="table-responsive-card">
            <table className="enterprise-data-table">
              <thead>
                <tr>
                  <th>Property Unit</th>
                  <th>Inspection Type</th>
                  <th>Scheduled Date</th>
                  <th>Inspector</th>
                  <th>Condition</th>
                  <th>Alarms & HVAC</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {inspections.map((i) => (
                  <tr key={i.id}>
                    <td><strong>{i.property_title}</strong></td>
                    <td><span className="category-pill">{i.inspection_type}</span></td>
                    <td>{i.scheduled_date}</td>
                    <td>{i.inspector_name}</td>
                    <td>
                      <span className={`condition-tag cond-${i.overall_condition.toLowerCase()}`}>
                        {i.overall_condition}
                      </span>
                    </td>
                    <td>
                      <span className="text-success">
                        Alarms: {i.smoke_alarms_checked ? '✓' : '✗'} • HVAC: {i.hvac_operational ? '✓' : '✗'}
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill status-${i.status.toLowerCase().replace(' ', '-')}`}>
                        {i.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DOCUMENTS SUBTAB */}
      {activeSubTab === 'documents' && (
        <div>
          <div className="view-header-strip">
            <div>
              <h2>Compliance & Document Vault</h2>
              <p className="text-muted">Repository of signed leases, safety certificates, building disclosures, and floor plans.</p>
            </div>
            <button className="btn btn-primary" onClick={onAddDocument}>
              <Plus size={16} /> Upload Specimen
            </button>
          </div>

          <div className="cards-grid">
            {documents.map((d) => (
              <div key={d.id} className="doc-card">
                <div className="doc-icon"><FileText size={24} color="#2563eb" /></div>
                <div className="doc-body">
                  <h4>{d.title}</h4>
                  <span className="doc-meta">{d.doc_type} • {d.file_size_kb} KB</span>
                  <div className="doc-links">
                    <span>Linked: {d.property_title || 'General Vault'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NOTIFICATIONS SUBTAB */}
      {activeSubTab === 'notifications' && (
        <div>
          <div className="view-header-strip">
            <div>
              <h2>System Alerts & Expiry Notices</h2>
              <p className="text-muted">Audited alerts regarding rent receipts, approaching lease maturities, and maintenance tickets.</p>
            </div>
          </div>

          <div className="notifications-stream">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`notif-card ${!n.is_read ? 'unread' : ''}`}
                onClick={() => !n.is_read && onMarkNotificationRead(n.id)}
              >
                <div className="notif-header">
                  <div className="notif-title-row">
                    <span className={`notif-severity sev-${n.severity.toLowerCase()}`} />
                    <h4>{n.title}</h4>
                    <span className="notif-cat-tag">{n.category}</span>
                  </div>
                  <span className="notif-time">{n.created_at.split('T')[0]}</span>
                </div>
                <p className="notif-msg">{n.message}</p>
                {!n.is_read && <span className="unread-dot-badge">Click to dismiss</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
