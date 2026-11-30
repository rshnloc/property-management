import React, { useState } from 'react';
import {
  Wrench, Plus, Search, AlertTriangle, CheckCircle2,
  Clock, Truck, DollarSign, Calendar
} from 'lucide-react';
import { MaintenanceRequest } from '../types';

interface MaintenanceViewProps {
  requests: MaintenanceRequest[];
  onAddTicket: () => void;
  onUpdateStatus: (id: number, status: string) => void;
}

export const MaintenanceView: React.FC<MaintenanceViewProps> = ({
  requests,
  onAddTicket,
  onUpdateStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = requests.filter((r) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      r.title.toLowerCase().includes(term) ||
      (r.property_title || '').toLowerCase().includes(term);
    const matchesPriority = priorityFilter === 'All' || r.priority === priorityFilter;
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  return (
    <div className="module-view-container">
      <div className="view-header-strip">
        <div>
          <h2>Maintenance Work Orders & Dispatch</h2>
          <p className="text-muted">Track tenant maintenance tickets, contractor assignments, and estimated repairs.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddTicket}>
          <Plus size={16} /> Open Work Order
        </button>
      </div>

      <div className="filter-controls-card">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search work order title or property..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-dropdowns">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </div>

      <div className="table-responsive-card">
        <table className="enterprise-data-table">
          <thead>
            <tr>
              <th>Ticket Summary</th>
              <th>Property Unit</th>
              <th>Assigned Trade Contractor</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Est. / Actual Cost</th>
              <th>Progress Workflow</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <div className="ticket-title-wrap">
                    <strong>{ticket.title}</strong>
                    <p className="ticket-desc-text">{ticket.description}</p>
                    {ticket.resolution_notes && (
                      <span className="res-notes">Notes: {ticket.resolution_notes}</span>
                    )}
                  </div>
                </td>
                <td>
                  <strong>{ticket.property_title}</strong>
                  <span className="sub-label">{ticket.property_address}</span>
                </td>
                <td>
                  <div className="vendor-assign-pill">
                    <Truck size={12} /> {ticket.vendor_name || 'Unassigned'}
                  </div>
                </td>
                <td>
                  <span className={`priority-badge priority-${ticket.priority.toLowerCase()}`}>
                    {ticket.priority}
                  </span>
                </td>
                <td>
                  <span className={`status-pill status-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                    {ticket.status}
                  </span>
                </td>
                <td>
                  <span>Est: ${ticket.estimated_cost}</span>
                  {ticket.actual_cost > 0 && (
                    <span className="sub-label">Actual: ${ticket.actual_cost}</span>
                  )}
                </td>
                <td>
                  <div className="workflow-action-group">
                    {ticket.status === 'Open' && (
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => onUpdateStatus(ticket.id, 'In Progress')}
                      >
                        Start Job
                      </button>
                    )}
                    {ticket.status === 'In Progress' && (
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => onUpdateStatus(ticket.id, 'Resolved')}
                      >
                        Resolve
                      </button>
                    )}
                    {ticket.status === 'Resolved' && (
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => onUpdateStatus(ticket.id, 'Open')}
                      >
                        Re-open
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
