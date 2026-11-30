import React from 'react';
import {
  Building2, Users, FileText, DollarSign, Wrench, ShieldCheck,
  FolderLock, Bell, BarChart3, Truck
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  counts: {
    properties: number;
    tenants: number;
    leases: number;
    maintenance: number;
    inspections: number;
    notifications: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, counts }) => {
  const navItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: BarChart3 },
    { id: 'properties', label: 'Properties & Units', icon: Building2, count: counts.properties },
    { id: 'tenants', label: 'Tenants Portfolio', icon: Users, count: counts.tenants },
    { id: 'leases', label: 'Lease Contracts', icon: FileText, count: counts.leases },
    { id: 'finances', label: 'Finances & Ledger', icon: DollarSign },
    { id: 'maintenance', label: 'Work Orders', icon: Wrench, count: counts.maintenance },
    { id: 'vendors', label: 'Vendors & Trade', icon: Truck },
    { id: 'inspections', label: 'Inspections & Audits', icon: ShieldCheck, count: counts.inspections },
    { id: 'documents', label: 'Document Vault', icon: FolderLock },
    { id: 'notifications', label: 'Alerts & Notices', icon: Bell, badge: counts.notifications },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-badge">
          <Building2 size={24} color="#3b82f6" />
        </div>
        <div>
          <h1>PropFlow Enterprise</h1>
          <span className="version-pill">v2.0 • Offline Demo</span>
        </div>
      </div>

      <div className="sidebar-section-title">PORTFOLIO WORKSPACES</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-item-icon">
                <Icon size={18} />
              </span>
              <span className="nav-item-label">{item.label}</span>
              {typeof item.count === 'number' && (
                <span className="nav-counter">{item.count}</span>
              )}
              {item.badge && item.badge > 0 ? (
                <span className="nav-badge-alert">{item.badge}</span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile-summary">
          <div className="avatar-placeholder">DP</div>
          <div className="user-details">
            <span className="user-name">Demo Property Manager</span>
            <span className="user-role">Test Portfolio Admin</span>
          </div>
        </div>
        <p className="privacy-badge">Zero Credentials & Mock Data Safeguard</p>
      </div>
    </aside>
  );
};
