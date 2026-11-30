import React from 'react';
import { X } from 'lucide-react';
import { Property, Tenant, Lease, Vendor } from '../types';

interface ModalContainerProps {
  type: string;
  onClose: () => void;
  properties: Property[];
  tenants: Tenant[];
  leases: Lease[];
  vendors: Vendor[];
  onSubmit: (type: string, data: any) => Promise<void>;
}

export const ModalContainer: React.FC<ModalContainerProps> = ({
  type,
  onClose,
  properties,
  tenants,
  leases,
  vendors,
  onSubmit
}) => {
  // Local state for each form variant
  const [propForm, setPropForm] = React.useState({
    title: '',
    address: '105 Demo Willow Way, Testville, TS 10006',
    property_type: 'Apartment',
    rent_amount: 1750,
    deposit_amount: 1750,
    bedrooms: 2,
    bathrooms: 2,
    square_feet: 980,
    image_url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=80',
    amenities: 'Balcony, Central AC, In-unit Washer/Dryer'
  });

  const [tenantForm, setTenantForm] = React.useState({
    full_name: '',
    email: 'test.applicant@example.test',
    phone: '555-0150',
    emergency_contact_name: 'Demo Contact (Family)',
    emergency_contact_phone: '555-0199',
    employer_demo_name: 'Demo Software Labs',
    income_level: 80000,
    credit_rating: 'Excellent (Demo 750)'
  });

  const [leaseForm, setLeaseForm] = React.useState({
    property_id: properties[0]?.id || 0,
    tenant_id: tenants[0]?.id || 0,
    start_date: '2026-12-01',
    end_date: '2027-11-30',
    monthly_rent: properties[0]?.rent_amount || 1750,
    security_deposit: properties[0]?.deposit_amount || 1750,
    late_fee_days: 5,
    late_fee_amount: 50
  });

  const [payForm, setPayForm] = React.useState({
    lease_id: leases[0]?.id || 0,
    amount: leases[0]?.monthly_rent || 1750,
    payment_date: new Date().toISOString().split('T')[0],
    payment_method: 'Demo Electronic Transfer',
    transaction_reference: 'DEMO-TX-' + Math.floor(1000 + Math.random() * 9000),
    category: 'Rent',
    notes: 'Regular demo monthly rent payment'
  });

  const [expForm, setExpForm] = React.useState({
    property_id: properties[0]?.id || 0,
    vendor_id: vendors[0]?.id || undefined,
    title: 'Routine seasonal plumbing tune-up',
    category: 'Repairs',
    amount: 160,
    expense_date: new Date().toISOString().split('T')[0],
    invoice_number: 'INV-DEMO-' + Math.floor(100 + Math.random() * 900)
  });

  const [ticketForm, setTicketForm] = React.useState({
    property_id: properties[0]?.id || 0,
    assigned_vendor_id: vendors[0]?.id || undefined,
    title: '',
    description: '',
    priority: 'Medium',
    estimated_cost: 150
  });

  const [vendorForm, setVendorForm] = React.useState({
    company_name: '',
    contact_person: 'Demo Trade Rep',
    email: 'contact@demo-trade.demo.test',
    phone: '555-0455',
    category: 'Plumbing',
    hourly_rate: 85,
    insurance_policy: 'POL-DEMO-9988'
  });

  const [inspForm, setInspForm] = React.useState({
    property_id: properties[0]?.id || 0,
    inspection_type: 'Routine Annual',
    scheduled_date: new Date().toISOString().split('T')[0],
    inspector_name: 'Demo Field Compliance Officer',
    overall_condition: 'Good',
    smoke_alarms_checked: true,
    hvac_operational: true,
    notes: 'Safety review passed successfully.'
  });

  const [docForm, setDocForm] = React.useState({
    property_id: properties[0]?.id || 0,
    title: '',
    doc_type: 'Lease Agreement',
    file_path: '/demo_vault/documents/sample_contract.pdf',
    file_size_kb: 285
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'property') await onSubmit('property', propForm);
    if (type === 'tenant') await onSubmit('tenant', tenantForm);
    if (type === 'lease') await onSubmit('lease', leaseForm);
    if (type === 'payment') await onSubmit('payment', payForm);
    if (type === 'expense') await onSubmit('expense', expForm);
    if (type === 'ticket') await onSubmit('ticket', ticketForm);
    if (type === 'vendor') await onSubmit('vendor', vendorForm);
    if (type === 'inspection') await onSubmit('inspection', inspForm);
    if (type === 'document') await onSubmit('document', docForm);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            {type === 'property' && 'Add Real Estate Unit'}
            {type === 'tenant' && 'Register Demo Tenant'}
            {type === 'lease' && 'Execute Lease Agreement'}
            {type === 'payment' && 'Record Rent Transaction'}
            {type === 'expense' && 'Log Operating Expense'}
            {type === 'ticket' && 'Open Maintenance Work Order'}
            {type === 'vendor' && 'Onboard Trade Vendor'}
            {type === 'inspection' && 'Schedule Property Audit'}
            {type === 'document' && 'Archive Compliance Document'}
          </h3>
          <button className="btn-close-modal" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form-body">
          {type === 'property' && (
            <>
              <div className="form-group">
                <label>Unit Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Parkview Residences Unit 401"
                  value={propForm.title}
                  onChange={(e) => setPropForm({ ...propForm, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Demo Physical Address</label>
                <input
                  type="text"
                  required
                  value={propForm.address}
                  onChange={(e) => setPropForm({ ...propForm, address: e.target.value })}
                />
              </div>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Type</label>
                  <select
                    value={propForm.property_type}
                    onChange={(e) => setPropForm({ ...propForm, property_type: e.target.value })}
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="Single Family">Single Family</option>
                    <option value="Condo">Condo</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Studio">Studio</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Monthly Rent ($)</label>
                  <input
                    type="number"
                    value={propForm.rent_amount}
                    onChange={(e) => setPropForm({ ...propForm, rent_amount: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <div className="form-grid-3">
                <div className="form-group">
                  <label>Bedrooms</label>
                  <input
                    type="number"
                    value={propForm.bedrooms}
                    onChange={(e) => setPropForm({ ...propForm, bedrooms: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="form-group">
                  <label>Bathrooms</label>
                  <input
                    type="number"
                    step="0.5"
                    value={propForm.bathrooms}
                    onChange={(e) => setPropForm({ ...propForm, bathrooms: parseFloat(e.target.value) || 0 })}
                  />
                </div>
                <div className="form-group">
                  <label>Sq Ft</label>
                  <input
                    type="number"
                    value={propForm.square_feet}
                    onChange={(e) => setPropForm({ ...propForm, square_feet: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
            </>
          )}

          {type === 'tenant' && (
            <>
              <div className="form-group">
                <label>Full Demo Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Morgan Demo-Occupant"
                  value={tenantForm.full_name}
                  onChange={(e) => setTenantForm({ ...tenantForm, full_name: e.target.value })}
                />
              </div>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Demo Email</label>
                  <input
                    type="email"
                    required
                    value={tenantForm.email}
                    onChange={(e) => setTenantForm({ ...tenantForm, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Demo Phone</label>
                  <input
                    type="text"
                    required
                    value={tenantForm.phone}
                    onChange={(e) => setTenantForm({ ...tenantForm, phone: e.target.value })}
                  />
                </div>
              </div>
            </>
          )}

          {type === 'lease' && (
            <>
              <div className="form-group">
                <label>Property Unit</label>
                <select
                  value={leaseForm.property_id}
                  onChange={(e) => setLeaseForm({ ...leaseForm, property_id: parseInt(e.target.value) })}
                >
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>{p.title} (${p.rent_amount}/mo)</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Select Tenant</label>
                <select
                  value={leaseForm.tenant_id}
                  onChange={(e) => setLeaseForm({ ...leaseForm, tenant_id: parseInt(e.target.value) })}
                >
                  {tenants.map((t) => (
                    <option key={t.id} value={t.id}>{t.full_name}</option>
                  ))}
                </select>
              </div>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    value={leaseForm.start_date}
                    onChange={(e) => setLeaseForm({ ...leaseForm, start_date: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    value={leaseForm.end_date}
                    onChange={(e) => setLeaseForm({ ...leaseForm, end_date: e.target.value })}
                  />
                </div>
              </div>
            </>
          )}

          {type === 'payment' && (
            <>
              <div className="form-group">
                <label>Lease Reference</label>
                <select
                  value={payForm.lease_id}
                  onChange={(e) => setPayForm({ ...payForm, lease_id: parseInt(e.target.value) })}
                >
                  {leases.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.property_title} — {l.tenant_name} (${l.monthly_rent})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Amount ($)</label>
                <input
                  type="number"
                  value={payForm.amount}
                  onChange={(e) => setPayForm({ ...payForm, amount: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </>
          )}

          {type === 'expense' && (
            <>
              <div className="form-group">
                <label>Property Unit</label>
                <select
                  value={expForm.property_id}
                  onChange={(e) => setExpForm({ ...expForm, property_id: parseInt(e.target.value) })}
                >
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Expense Title</label>
                <input
                  type="text"
                  required
                  value={expForm.title}
                  onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Amount ($)</label>
                <input
                  type="number"
                  value={expForm.amount}
                  onChange={(e) => setExpForm({ ...expForm, amount: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </>
          )}

          {type === 'ticket' && (
            <>
              <div className="form-group">
                <label>Property Unit</label>
                <select
                  value={ticketForm.property_id}
                  onChange={(e) => setTicketForm({ ...ticketForm, property_id: parseInt(e.target.value) })}
                >
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Issue Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Water heater diagnostic"
                  value={ticketForm.title}
                  onChange={(e) => setTicketForm({ ...ticketForm, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Work Order Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Details of the reported demo maintenance issue..."
                  value={ticketForm.description}
                  onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                />
              </div>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Trade Contractor</label>
                  <select
                    value={ticketForm.assigned_vendor_id}
                    onChange={(e) => setTicketForm({ ...ticketForm, assigned_vendor_id: parseInt(e.target.value) })}
                  >
                    {vendors.map((v) => (
                      <option key={v.id} value={v.id}>{v.company_name} ({v.category})</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    value={ticketForm.priority}
                    onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value as any })}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div className="modal-actions-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Confirm & Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
