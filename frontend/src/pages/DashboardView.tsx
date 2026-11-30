import React from 'react';
import {
  Building2, Users, FileCheck, DollarSign,
  TrendingUp, AlertTriangle, ArrowUpRight, ArrowDownRight,
  ShieldAlert, Wrench, CheckCircle2, Clock
} from 'lucide-react';
import { DashboardStats, FinancialSummary, MaintenanceRequest } from '../types';

interface DashboardViewProps {
  stats: DashboardStats;
  finances: FinancialSummary | null;
  recentTickets: MaintenanceRequest[];
  onNavigate: (tab: string) => void;
  onOpenModal: (type: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  stats,
  finances,
  recentTickets,
  onNavigate,
  onOpenModal
}) => {
  return (
    <div className="dashboard-view-container">
      {/* Top Banner */}
      <div className="executive-banner">
        <div>
          <h2>Executive Management Summary</h2>
          <p>Real-time operating income, unit availability, and operational ticket workflow.</p>
        </div>
        <div className="quick-actions-bar">
          <button className="btn btn-primary" onClick={() => onOpenModal('property')}>
            + New Unit
          </button>
          <button className="btn btn-secondary" onClick={() => onOpenModal('lease')}>
            + New Lease
          </button>
          <button className="btn btn-secondary" onClick={() => onOpenModal('ticket')}>
            + Dispatch Ticket
          </button>
        </div>
      </div>

      {/* KPI Highlights Grid */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Gross Revenue</span>
            <span className="kpi-icon-wrap bg-blue"><DollarSign size={20} /></span>
          </div>
          <div className="kpi-value">${stats.total_collected_revenue.toLocaleString()}</div>
          <div className="kpi-meta text-success">
            <ArrowUpRight size={14} /> NOI: ${stats.net_operating_income.toLocaleString()}
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Occupancy Rate</span>
            <span className="kpi-icon-wrap bg-green"><TrendingUp size={20} /></span>
          </div>
          <div className="kpi-value">{stats.occupancy_rate}%</div>
          <div className="kpi-meta text-muted">
            {stats.rented_properties} of {stats.total_properties} Units Occupied
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Active Leases</span>
            <span className="kpi-icon-wrap bg-purple"><FileCheck size={20} /></span>
          </div>
          <div className="kpi-value">{stats.active_leases}</div>
          <div className="kpi-meta text-muted">
            {stats.total_tenants} Verified Demo Tenants
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Open Work Orders</span>
            <span className="kpi-icon-wrap bg-orange"><Wrench size={20} /></span>
          </div>
          <div className="kpi-value">{stats.open_maintenance_tickets}</div>
          <div className="kpi-meta text-warning">
            <AlertTriangle size={14} /> {stats.urgent_tickets} Urgent Dispatch
          </div>
        </div>
      </div>

      {/* Financial Performance & Monthly Cashflow Breakdown */}
      <div className="dashboard-columns">
        <div className="panel-card flex-2">
          <div className="panel-header">
            <div>
              <h3>Monthly Operating Performance</h3>
              <p className="text-muted">Net Cash Flow and expense allocation ratios</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('finances')}>
              Full Ledger →
            </button>
          </div>

          <div className="financial-stats-row">
            <div className="sub-stat">
              <span className="text-muted">Total Invoiced</span>
              <strong>${finances?.total_revenue.toLocaleString() || '0'}</strong>
            </div>
            <div className="sub-stat">
              <span className="text-muted">Operating Expenses</span>
              <strong className="text-danger">${finances?.total_expenses.toLocaleString() || '0'}</strong>
            </div>
            <div className="sub-stat">
              <span className="text-muted">Operating Expense Ratio</span>
              <strong>{finances?.operating_expense_ratio || '0'}%</strong>
            </div>
          </div>

          <div className="monthly-chart-bars">
            {finances?.monthly_breakdown.map((item, idx) => (
              <div key={idx} className="month-bar-group">
                <div className="bars-track">
                  <div
                    className="bar bar-revenue"
                    style={{ height: `${Math.min(100, (item.revenue / (stats.total_collected_revenue || 1)) * 100)}%` }}
                    title={`Revenue: $${item.revenue}`}
                  />
                  <div
                    className="bar bar-expense"
                    style={{ height: `${Math.min(100, (item.expenses / (stats.total_collected_revenue || 1)) * 100)}%` }}
                    title={`Expenses: $${item.expenses}`}
                  />
                </div>
                <span className="month-label">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Dispatch Tickets */}
        <div className="panel-card flex-1">
          <div className="panel-header">
            <div>
              <h3>Urgent Work Orders</h3>
              <p className="text-muted">Active tickets requiring attention</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('maintenance')}>
              View All →
            </button>
          </div>

          <div className="ticket-list-compact">
            {recentTickets.slice(0, 4).map((ticket) => (
              <div key={ticket.id} className="ticket-item-row">
                <div className="ticket-info">
                  <div className="ticket-title-wrap">
                    <strong>{ticket.title}</strong>
                    <span className={`priority-badge priority-${ticket.priority.toLowerCase()}`}>
                      {ticket.priority}
                    </span>
                  </div>
                  <div className="ticket-sub">
                    <span>{ticket.property_title}</span>
                    <span>•</span>
                    <span>{ticket.vendor_name || 'Unassigned'}</span>
                  </div>
                </div>
                <span className={`status-pill status-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                  {ticket.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
