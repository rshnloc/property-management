import React, { useState, useEffect } from 'react';
import {
  Building2, Users, FileText, CreditCard, Wrench, LayoutDashboard,
  Plus, Trash2, CheckCircle, Clock, AlertTriangle, Search
} from 'lucide-react';
import { api } from './api';
import { Property, Tenant, Lease, Payment, MaintenanceRequest, DashboardStats } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'properties' | 'tenants' | 'leases' | 'payments' | 'maintenance'>('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [leases, setLeases] = useState<Lease[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [maintenance, setMaintenance] = useState<MaintenanceRequest[]>([]);
  
  // Search state
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [showPropModal, setShowPropModal] = useState(false);
  const [showTenantModal, setShowTenantModal] = useState(false);
  const [showLeaseModal, setShowLeaseModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showMaintModal, setShowMaintModal] = useState(false);

  // New item form states (Pure demo/test values)
  const [propForm, setPropForm] = useState({
    title: '',
    address: '123 Demo Street, Suite 1, Testville',
    property_type: 'Apartment',
    rent_amount: 1500,
    deposit_amount: 1500,
    bedrooms: 2,
    bathrooms: 1,
    image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=80'
  });

  const [tenantForm, setTenantForm] = useState({
    full_name: '',
    email: 'test.tenant@example.test',
    phone: '555-0100',
    emergency_contact: 'Demo Contact (555-0199)'
  });

  const [leaseForm, setLeaseForm] = useState({
    property_id: 0,
    tenant_id: 0,
    start_date: '2026-12-01',
    end_date: '2027-11-30',
    monthly_rent: 1500,
    security_deposit: 1500
  });

  const [paymentForm, setPaymentForm] = useState({
    lease_id: 0,
    amount: 1500,
    payment_date: new Date().toISOString().split('T')[0],
    payment_method: 'Demo Bank Transfer',
    notes: 'Standard demo monthly rent'
  });

  const [maintForm, setMaintForm] = useState({
    property_id: 0,
    title: '',
    description: '',
    priority: 'Medium'
  });

  const loadAllData = async () => {
    try {
      const [s, p, t, l, pay, m] = await Promise.all([
        api.getDashboardStats(),
        api.getProperties(),
        api.getTenants(),
        api.getLeases(),
        api.getPayments(),
        api.getMaintenanceRequests()
      ]);
      setStats(s);
      setProperties(p);
      setTenants(t);
      setLeases(l);
      setPayments(pay);
      setMaintenance(m);

      if (p.length > 0) {
        setLeaseForm(prev => ({ ...prev, property_id: p[0].id }));
        setMaintForm(prev => ({ ...prev, property_id: p[0].id }));
      }
      if (t.length > 0) {
        setLeaseForm(prev => ({ ...prev, tenant_id: t[0].id }));
      }
      if (l.length > 0) {
        setPaymentForm(prev => ({ ...prev, lease_id: l[0].id, amount: l[0].monthly_rent }));
      }
    } catch (err) {
      console.error('Error loading data', err);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleCreateProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createProperty(propForm);
    setShowPropModal(false);
    setPropForm({
      title: '',
      address: '123 Demo Street, Suite 1, Testville',
      property_type: 'Apartment',
      rent_amount: 1500,
      deposit_amount: 1500,
      bedrooms: 2,
      bathrooms: 1,
      image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=80'
    });
    loadAllData();
  };

  const handleDeleteProperty = async (id: number) => {
    if (confirm('Delete this demo property?')) {
      await api.deleteProperty(id);
      loadAllData();
    }
  };

  const handleCreateTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createTenant(tenantForm);
    setShowTenantModal(false);
    setTenantForm({
      full_name: '',
      email: 'test.tenant@example.test',
      phone: '555-0100',
      emergency_contact: 'Demo Contact (555-0199)'
    });
    loadAllData();
  };

  const handleDeleteTenant = async (id: number) => {
    if (confirm('Remove this demo tenant?')) {
      await api.deleteTenant(id);
      loadAllData();
    }
  };

  const handleCreateLease = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createLease(leaseForm);
    setShowLeaseModal(false);
    loadAllData();
  };

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createPayment(paymentForm);
    setShowPaymentModal(false);
    loadAllData();
  };

  const handleCreateMaint = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createMaintenanceRequest(maintForm as any);
    setShowMaintModal(false);
    setMaintForm({ property_id: properties[0]?.id || 0, title: '', description: '', priority: 'Medium' });
    loadAllData();
  };

  const handleToggleMaintStatus = async (id: number, currentStatus: string) => {
    const nextStatus = currentStatus === 'Open' ? 'In Progress' : currentStatus === 'In Progress' ? 'Resolved' : 'Open';
    await api.updateMaintenanceStatus(id, nextStatus);
    loadAllData();
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <Building2 size={28} color="#3b82f6" />
          <h1>PropFlow</h1>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button
            className={`nav-item ${activeTab === 'properties' ? 'active' : ''}`}
            onClick={() => setActiveTab('properties')}
          >
            <Building2 size={18} /> Properties ({properties.length})
          </button>
          <button
            className={`nav-item ${activeTab === 'tenants' ? 'active' : ''}`}
            onClick={() => setActiveTab('tenants')}
          >
            <Users size={18} /> Tenants ({tenants.length})
          </button>
          <button
            className={`nav-item ${activeTab === 'leases' ? 'active' : ''}`}
            onClick={() => setActiveTab('leases')}
          >
            <FileText size={18} /> Leases ({leases.length})
          </button>
          <button
            className={`nav-item ${activeTab === 'payments' ? 'active' : ''}`}
            onClick={() => setActiveTab('payments')}
          >
            <CreditCard size={18} /> Rent & Payments
          </button>
          <button
            className={`nav-item ${activeTab === 'maintenance' ? 'active' : ''}`}
            onClick={() => setActiveTab('maintenance')}
          >
            <Wrench size={18} /> Maintenance ({maintenance.filter(m => m.status !== 'Resolved').length})
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>Demo & Test Environment</p>
          <p style={{ marginTop: '4px', fontSize: '0.75rem', color: '#475569' }}>PropFlow v1.0 • No credentials stored</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && stats && (
          <div>
            <div className="page-header">
              <div>
                <h2>Portfolio Overview</h2>
                <p>Welcome to your property management dashboard.</p>
              </div>
              <button className="btn btn-primary" onClick={() => setShowPropModal(true)}>
                <Plus size={16} /> Add Property
              </button>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}>
                  <Building2 size={24} />
                </div>
                <div className="stat-info">
                  <h3>Total Properties</h3>
                  <div className="stat-value">{stats.total_properties}</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#ecfdf5', color: '#059669' }}>
                  <CheckCircle size={24} />
                </div>
                <div className="stat-info">
                  <h3>Occupancy</h3>
                  <div className="stat-value">
                    {stats.total_properties > 0 ? Math.round((stats.rented_properties / stats.total_properties) * 100) : 0}%
                  </div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}>
                  <Users size={24} />
                </div>
                <div className="stat-info">
                  <h3>Total Tenants</h3>
                  <div className="stat-value">{stats.total_tenants}</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#f5f3ff', color: '#7c3aed' }}>
                  <CreditCard size={24} />
                </div>
                <div className="stat-info">
                  <h3>Collected Rent</h3>
                  <div className="stat-value">${stats.total_collected_revenue.toLocaleString()}</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>
                  <AlertTriangle size={24} />
                </div>
                <div className="stat-info">
                  <h3>Pending Tickets</h3>
                  <div className="stat-value">{stats.pending_maintenance}</div>
                </div>
              </div>
            </div>

            {/* Quick overview sections */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div className="table-container" style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '14px', fontSize: '1.1rem' }}>Active Maintenance Requests</h3>
                {maintenance.length === 0 ? (
                  <p style={{ color: '#64748b' }}>No pending requests.</p>
                ) : (
                  maintenance.slice(0, 4).map(m => (
                    <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                      <div>
                        <strong>{m.title}</strong>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{m.property_title}</div>
                      </div>
                      <span className={`badge ${m.status === 'Resolved' ? 'badge-available' : 'badge-pending'}`}>
                        {m.status}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="table-container" style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '14px', fontSize: '1.1rem' }}>Recent Rent Transactions</h3>
                {payments.length === 0 ? (
                  <p style={{ color: '#64748b' }}>No transactions recorded.</p>
                ) : (
                  payments.slice(0, 4).map(p => (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                      <div>
                        <strong>{p.tenant_name}</strong>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{p.payment_date} • {p.payment_method}</div>
                      </div>
                      <div style={{ fontWeight: 700, color: '#16a34a' }}>
                        +${p.amount.toLocaleString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* PROPERTIES TAB */}
        {activeTab === 'properties' && (
          <div>
            <div className="page-header">
              <div>
                <h2>Properties Directory</h2>
                <p>Manage demo units, specifications, and listing statuses.</p>
              </div>
              <button className="btn btn-primary" onClick={() => setShowPropModal(true)}>
                <Plus size={16} /> Add Property
              </button>
            </div>

            <div className="cards-grid">
              {properties.map(p => (
                <div className="property-card" key={p.id}>
                  <img
                    src={p.image_url || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=80'}
                    alt={p.title}
                    className="property-image"
                  />
                  <div className="property-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <span className={`badge ${p.status === 'Available' ? 'badge-available' : p.status === 'Rented' ? 'badge-rented' : 'badge-maintenance'}`}>
                        {p.status}
                      </span>
                      <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#2563eb' }}>
                        ${p.rent_amount}<span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 400 }}>/mo</span>
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>{p.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '14px' }}>{p.address}</p>

                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: '#475569', marginBottom: '16px', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                      <span><strong>{p.bedrooms}</strong> Beds</span>
                      <span>•</span>
                      <span><strong>{p.bathrooms}</strong> Baths</span>
                      <span>•</span>
                      <span>{p.property_type}</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProperty(p.id)}>
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TENANTS TAB */}
        {activeTab === 'tenants' && (
          <div>
            <div className="page-header">
              <div>
                <h2>Tenants Directory</h2>
                <p>Track test demo tenant contacts and active lease statuses.</p>
              </div>
              <button className="btn btn-primary" onClick={() => setShowTenantModal(true)}>
                <Plus size={16} /> Add Tenant
              </button>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Demo Name</th>
                    <th>Email Address</th>
                    <th>Phone</th>
                    <th>Emergency Contact</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tenants.map(t => (
                    <tr key={t.id}>
                      <td><strong>{t.full_name}</strong></td>
                      <td>{t.email}</td>
                      <td>{t.phone}</td>
                      <td>{t.emergency_contact}</td>
                      <td>
                        <span className={`badge ${t.status === 'Active' ? 'badge-active' : 'badge-pending'}`}>
                          {t.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteTenant(t.id)}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* LEASES TAB */}
        {activeTab === 'leases' && (
          <div>
            <div className="page-header">
              <div>
                <h2>Lease Agreements</h2>
                <p>Manage rental contracts between units and test tenants.</p>
              </div>
              <button className="btn btn-primary" onClick={() => setShowLeaseModal(true)}>
                <Plus size={16} /> Create Lease
              </button>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Tenant</th>
                    <th>Monthly Rent</th>
                    <th>Security Deposit</th>
                    <th>Duration</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leases.map(l => (
                    <tr key={l.id}>
                      <td><strong>{l.property_title}</strong></td>
                      <td>{l.tenant_name}</td>
                      <td>${l.monthly_rent}/mo</td>
                      <td>${l.security_deposit}</td>
                      <td>{l.start_date} → {l.end_date}</td>
                      <td>
                        <span className="badge badge-active">{l.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PAYMENTS TAB */}
        {activeTab === 'payments' && (
          <div>
            <div className="page-header">
              <div>
                <h2>Rent & Payments Ledger</h2>
                <p>Track test demo income, ledger receipts, and transaction dates.</p>
              </div>
              <button className="btn btn-primary" onClick={() => setShowPaymentModal(true)}>
                <Plus size={16} /> Record Payment
              </button>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Tenant</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.id}>
                      <td><strong>{p.property_title}</strong></td>
                      <td>{p.tenant_name}</td>
                      <td style={{ fontWeight: 700, color: '#16a34a' }}>+${p.amount.toLocaleString()}</td>
                      <td>{p.payment_date}</td>
                      <td>{p.payment_method}</td>
                      <td>
                        <span className="badge badge-available">{p.status}</span>
                      </td>
                      <td>{p.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MAINTENANCE TAB */}
        {activeTab === 'maintenance' && (
          <div>
            <div className="page-header">
              <div>
                <h2>Maintenance & Repairs</h2>
                <p>Track open maintenance issues and update ticket statuses.</p>
              </div>
              <button className="btn btn-primary" onClick={() => setShowMaintModal(true)}>
                <Plus size={16} /> New Request
              </button>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Issue Title</th>
                    <th>Description</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {maintenance.map(m => (
                    <tr key={m.id}>
                      <td><strong>{m.property_title}</strong></td>
                      <td>{m.title}</td>
                      <td style={{ maxWidth: '300px' }}>{m.description}</td>
                      <td>
                        <span className={`badge ${m.priority === 'High' || m.priority === 'Urgent' ? 'badge-urgent' : 'badge-pending'}`}>
                          {m.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${m.status === 'Resolved' ? 'badge-available' : m.status === 'In Progress' ? 'badge-rented' : 'badge-urgent'}`}>
                          {m.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleToggleMaintStatus(m.id, m.status)}
                        >
                          Progress Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: ADD PROPERTY */}
      {showPropModal && (
        <div className="modal-overlay" onClick={() => setShowPropModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Test Property</h3>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowPropModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreateProperty}>
              <div className="form-group">
                <label>Property Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Oak Ridge Apartment 4C"
                  value={propForm.title}
                  onChange={e => setPropForm({ ...propForm, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Demo Address</label>
                <input
                  type="text"
                  required
                  value={propForm.address}
                  onChange={e => setPropForm({ ...propForm, address: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Type</label>
                  <select
                    value={propForm.property_type}
                    onChange={e => setPropForm({ ...propForm, property_type: e.target.value })}
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="Single Family">Single Family</option>
                    <option value="Condo">Condo</option>
                    <option value="Townhouse">Townhouse</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Monthly Rent ($)</label>
                  <input
                    type="number"
                    value={propForm.rent_amount}
                    onChange={e => setPropForm({ ...propForm, rent_amount: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Bedrooms</label>
                  <input
                    type="number"
                    value={propForm.bedrooms}
                    onChange={e => setPropForm({ ...propForm, bedrooms: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="form-group">
                  <label>Bathrooms</label>
                  <input
                    type="number"
                    step="0.5"
                    value={propForm.bathrooms}
                    onChange={e => setPropForm({ ...propForm, bathrooms: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowPropModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Property</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD TENANT */}
      {showTenantModal && (
        <div className="modal-overlay" onClick={() => setShowTenantModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Test Tenant</h3>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowTenantModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreateTenant}>
              <div className="form-group">
                <label>Full Name (Demo)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Morgan Demo-User"
                  value={tenantForm.full_name}
                  onChange={e => setTenantForm({ ...tenantForm, full_name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Demo Email</label>
                <input
                  type="email"
                  required
                  value={tenantForm.email}
                  onChange={e => setTenantForm({ ...tenantForm, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Demo Phone</label>
                <input
                  type="text"
                  required
                  value={tenantForm.phone}
                  onChange={e => setTenantForm({ ...tenantForm, phone: e.target.value })}
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowTenantModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Tenant</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE LEASE */}
      {showLeaseModal && (
        <div className="modal-overlay" onClick={() => setShowLeaseModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create Lease Agreement</h3>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowLeaseModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreateLease}>
              <div className="form-group">
                <label>Select Property</label>
                <select
                  value={leaseForm.property_id}
                  onChange={e => setLeaseForm({ ...leaseForm, property_id: parseInt(e.target.value) })}
                >
                  {properties.map(p => (
                    <option key={p.id} value={p.id}>{p.title} (${p.rent_amount}/mo)</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Select Tenant</label>
                <select
                  value={leaseForm.tenant_id}
                  onChange={e => setLeaseForm({ ...leaseForm, tenant_id: parseInt(e.target.value) })}
                >
                  {tenants.map(t => (
                    <option key={t.id} value={t.id}>{t.full_name}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    value={leaseForm.start_date}
                    onChange={e => setLeaseForm({ ...leaseForm, start_date: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    value={leaseForm.end_date}
                    onChange={e => setLeaseForm({ ...leaseForm, end_date: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Monthly Rent ($)</label>
                <input
                  type="number"
                  value={leaseForm.monthly_rent}
                  onChange={e => setLeaseForm({ ...leaseForm, monthly_rent: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowLeaseModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Lease</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RECORD PAYMENT */}
      {showPaymentModal && (
        <div className="modal-overlay" onClick={() => setShowPaymentModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Record Rent Payment</h3>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowPaymentModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreatePayment}>
              <div className="form-group">
                <label>Lease</label>
                <select
                  value={paymentForm.lease_id}
                  onChange={e => setPaymentForm({ ...paymentForm, lease_id: parseInt(e.target.value) })}
                >
                  {leases.map(l => (
                    <option key={l.id} value={l.id}>
                      {l.property_title} - {l.tenant_name} (${l.monthly_rent})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Payment Amount ($)</label>
                <input
                  type="number"
                  value={paymentForm.amount}
                  onChange={e => setPaymentForm({ ...paymentForm, amount: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div className="form-group">
                <label>Payment Method</label>
                <input
                  type="text"
                  value={paymentForm.payment_method}
                  onChange={e => setPaymentForm({ ...paymentForm, payment_method: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Notes</label>
                <input
                  type="text"
                  value={paymentForm.notes}
                  onChange={e => setPaymentForm({ ...paymentForm, notes: e.target.value })}
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowPaymentModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Record Payment</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NEW MAINTENANCE */}
      {showMaintModal && (
        <div className="modal-overlay" onClick={() => setShowMaintModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>New Maintenance Ticket</h3>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowMaintModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreateMaint}>
              <div className="form-group">
                <label>Property</label>
                <select
                  value={maintForm.property_id}
                  onChange={e => setMaintForm({ ...maintForm, property_id: parseInt(e.target.value) })}
                >
                  {properties.map(p => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Water heater inspection"
                  value={maintForm.title}
                  onChange={e => setMaintForm({ ...maintForm, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Details of the demo maintenance issue..."
                  value={maintForm.description}
                  onChange={e => setMaintForm({ ...maintForm, description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select
                  value={maintForm.priority}
                  onChange={e => setMaintForm({ ...maintForm, priority: e.target.value })}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowMaintModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Ticket</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
