import React, { useState, useEffect } from 'react';
import { api } from './api';
import {
  Property, Tenant, Lease, Payment, Expense, Vendor,
  MaintenanceRequest, Inspection, Document, Notification,
  DashboardStats, FinancialSummary
} from './types';
import { Sidebar } from './components/Sidebar';
import { ModalContainer } from './components/ModalContainer';
import { DashboardView } from './pages/DashboardView';
import { PropertiesView } from './pages/PropertiesView';
import { TenantsView } from './pages/TenantsView';
import { LeasesView } from './pages/LeasesView';
import { FinancesView } from './pages/FinancesView';
import { MaintenanceView } from './pages/MaintenanceView';
import { OperationsView } from './pages/OperationsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [financials, setFinancials] = useState<FinancialSummary | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [leases, setLeases] = useState<Lease[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [maintenance, setMaintenance] = useState<MaintenanceRequest[]>([]);
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Active modal
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const reloadAll = async () => {
    try {
      const [s, f, p, t, l, pay, exp, v, m, insp, doc, notif] = await Promise.all([
        api.getDashboardStats(),
        api.getFinancialSummary(),
        api.getProperties(),
        api.getTenants(),
        api.getLeases(),
        api.getPayments(),
        api.getExpenses(),
        api.getVendors(),
        api.getMaintenanceRequests(),
        api.getInspections(),
        api.getDocuments(),
        api.getNotifications()
      ]);
      setStats(s);
      setFinancials(f);
      setProperties(p);
      setTenants(t);
      setLeases(l);
      setPayments(pay);
      setExpenses(exp);
      setVendors(v);
      setMaintenance(m);
      setInspections(insp);
      setDocuments(doc);
      setNotifications(notif);
    } catch (err) {
      console.error('Data sync error:', err);
    }
  };

  useEffect(() => {
    reloadAll();
  }, []);

  const handleModalSubmit = async (type: string, data: any) => {
    try {
      if (type === 'property') await api.createProperty(data);
      if (type === 'tenant') await api.createTenant(data);
      if (type === 'lease') await api.createLease(data);
      if (type === 'payment') await api.createPayment(data);
      if (type === 'expense') await api.createExpense(data);
      if (type === 'ticket') await api.createMaintenanceRequest(data);
      if (type === 'vendor') await api.createVendor(data);
      if (type === 'inspection') await api.createInspection(data);
      if (type === 'document') await api.createDocument(data);
      await reloadAll();
    } catch (err) {
      console.error(`Error saving ${type}:`, err);
    }
  };

  const handleDeleteProperty = async (id: number) => {
    if (confirm('Delete this demo property unit?')) {
      await api.deleteProperty(id);
      reloadAll();
    }
  };

  const handleDeleteTenant = async (id: number) => {
    if (confirm('Remove this demo tenant record?')) {
      await api.deleteTenant(id);
      reloadAll();
    }
  };

  const handleUpdateTicketStatus = async (id: number, status: string) => {
    await api.updateMaintenanceRequest(id, { status: status as any });
    reloadAll();
  };

  const handleMarkNotifRead = async (id: number) => {
    await api.markNotificationRead(id);
    reloadAll();
  };

  return (
    <div className="enterprise-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        counts={{
          properties: properties.length,
          tenants: tenants.length,
          leases: leases.length,
          maintenance: maintenance.filter(m => m.status !== 'Resolved').length,
          inspections: inspections.filter(i => i.status === 'Scheduled').length,
          notifications: notifications.filter(n => !n.is_read).length
        }}
      />

      <main className="content-viewport">
        {activeTab === 'dashboard' && stats && (
          <DashboardView
            stats={stats}
            finances={financials}
            recentTickets={maintenance}
            onNavigate={(tab) => setActiveTab(tab)}
            onOpenModal={(type) => setActiveModal(type)}
          />
        )}

        {activeTab === 'properties' && (
          <PropertiesView
            properties={properties}
            onAddProperty={() => setActiveModal('property')}
            onDeleteProperty={handleDeleteProperty}
          />
        )}

        {activeTab === 'tenants' && (
          <TenantsView
            tenants={tenants}
            onAddTenant={() => setActiveModal('tenant')}
            onDeleteTenant={handleDeleteTenant}
          />
        )}

        {activeTab === 'leases' && (
          <LeasesView
            leases={leases}
            onAddLease={() => setActiveModal('lease')}
          />
        )}

        {activeTab === 'finances' && (
          <FinancesView
            payments={payments}
            expenses={expenses}
            summary={financials}
            onAddPayment={() => setActiveModal('payment')}
            onAddExpense={() => setActiveModal('expense')}
          />
        )}

        {activeTab === 'maintenance' && (
          <MaintenanceView
            requests={maintenance}
            onAddTicket={() => setActiveModal('ticket')}
            onUpdateStatus={handleUpdateTicketStatus}
          />
        )}

        {(['vendors', 'inspections', 'documents', 'notifications'].includes(activeTab)) && (
          <OperationsView
            vendors={vendors}
            inspections={inspections}
            documents={documents}
            notifications={notifications}
            activeSubTab={activeTab as any}
            onAddVendor={() => setActiveModal('vendor')}
            onAddInspection={() => setActiveModal('inspection')}
            onAddDocument={() => setActiveModal('document')}
            onMarkNotificationRead={handleMarkNotifRead}
          />
        )}
      </main>

      {activeModal && (
        <ModalContainer
          type={activeModal}
          onClose={() => setActiveModal(null)}
          properties={properties}
          tenants={tenants}
          leases={leases}
          vendors={vendors}
          onSubmit={handleModalSubmit}
        />
      )}
    </div>
  );
}
