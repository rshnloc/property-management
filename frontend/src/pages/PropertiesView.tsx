import React, { useState } from 'react';
import {
  Building2, Plus, Search, Filter, Trash2, Edit3,
  CheckCircle, AlertCircle, Home, MapPin, Maximize2
} from 'lucide-react';
import { Property } from '../types';

interface PropertiesViewProps {
  properties: Property[];
  onAddProperty: () => void;
  onDeleteProperty: (id: number) => void;
  onEditProperty?: (prop: Property) => void;
}

export const PropertiesView: React.FC<PropertiesViewProps> = ({
  properties,
  onAddProperty,
  onDeleteProperty,
  onEditProperty
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesType = typeFilter === 'All' || p.property_type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="module-view-container">
      <div className="view-header-strip">
        <div>
          <h2>Real Estate Units Portfolio</h2>
          <p className="text-muted">Manage property listings, pricing models, physical specs, and unit occupancy.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddProperty}>
          <Plus size={16} /> Add New Unit
        </button>
      </div>

      {/* Control Filter Bar */}
      <div className="filter-controls-card">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search by title, demo street address, or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-dropdowns">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Rented">Rented</option>
            <option value="Maintenance">Under Maintenance</option>
            <option value="Under Renovation">Under Renovation</option>
          </select>

          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="All">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="Single Family">Single Family</option>
            <option value="Condo">Condo</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Studio">Studio</option>
          </select>
        </div>
      </div>

      {/* Grid of Property Cards */}
      <div className="property-catalog-grid">
        {filteredProperties.map((prop) => (
          <div key={prop.id} className="enterprise-property-card">
            <div className="property-card-cover">
              <img
                src={prop.image_url || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=80'}
                alt={prop.title}
                className="property-img"
              />
              <span className={`status-tag status-tag-${prop.status.toLowerCase().replace(' ', '-')}`}>
                {prop.status}
              </span>
              <span className="type-tag">{prop.property_type}</span>
            </div>

            <div className="property-card-body">
              <div className="property-pricing-row">
                <span className="price-amount">${prop.rent_amount.toLocaleString()}</span>
                <span className="price-period">/month</span>
                <span className="deposit-tag">Dep: ${prop.deposit_amount}</span>
              </div>

              <h3 className="property-unit-title">{prop.title}</h3>
              <p className="property-unit-address">
                <MapPin size={14} /> {prop.address}
              </p>

              <div className="property-features-bar">
                <span><strong>{prop.bedrooms}</strong> Beds</span>
                <span className="divider">•</span>
                <span><strong>{prop.bathrooms}</strong> Baths</span>
                <span className="divider">•</span>
                <span><strong>{prop.square_feet}</strong> sq ft</span>
              </div>

              {prop.active_tenant_name && (
                <div className="tenant-occupant-badge">
                  <span>Occupant: <strong>{prop.active_tenant_name}</strong></span>
                </div>
              )}

              <p className="amenities-preview">{prop.amenities}</p>

              <div className="card-footer-actions">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onEditProperty && onEditProperty(prop)}
                >
                  <Edit3 size={14} /> Details
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDeleteProperty(prop.id)}
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
