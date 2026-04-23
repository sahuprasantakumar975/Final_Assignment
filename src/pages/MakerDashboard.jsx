import React, { useState, useEffect } from 'react';
import { ApiService } from '../utils/api';
import { Plus, Search, CheckCircle, XCircle, Clock, RefreshCw, Calendar } from 'lucide-react';

const MOCK_USERS = [
  { username: 'cbc_new_01', role: 'CBC',     status: 'PENDING',  date: '2024-05-15' },
  { username: 'cbc_new_02', role: 'CBC',     status: 'APPROVED', date: '2024-05-14' },
  { username: 'agent_01',   role: 'Retailer',status: 'PENDING',  date: '2024-05-13' },
];

const StatusBadge = ({ status }) => {
  if (status === 'APPROVED') return <span className="badge badge-success"><CheckCircle size={11}/> APPROVED</span>;
  if (status === 'REJECTED') return <span className="badge badge-danger"><XCircle size={11}/> REJECTED</span>;
  return <span className="badge badge-warning"><Clock size={11}/> PENDING</span>;
};

const MakerDashboard = () => {
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [filters, setFilters]   = useState({ status: 'ALL', role: 'ALL', startDate: '', endDate: '' });
  const [showOnboard, setShowOnboard] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        status:    filters.status,
        username:  localStorage.getItem('userName') || '',
        startDate: filters.startDate || '2024-01-01',
        endDate:   filters.endDate   || new Date().toISOString().split('T')[0],
        role:      filters.role,
      };
      const res = await ApiService.fetchUserList(payload);
      setUsers(res?.data || []);
    } catch {
      setError('API unavailable – showing demo data.');
      setUsers(MOCK_USERS);
    }
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  return (
    <div>
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 className="page-title">Maker Actions</h2>
          <p className="page-breadcrumb">Home / User Management / Maker</p>
        </div>
        <button id="btn-onboard-new" className="btn btn-primary" onClick={() => setShowOnboard(true)}>
          <Plus size={16} /> Onboard New CBC
        </button>
      </div>

      {/* Onboard modal (simple inline form) */}
      {showOnboard && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 200,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="card" style={{ width: '480px', maxHeight: '80vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
              <h3 style={{ color: 'var(--nsdl-maroon)', margin: 0, fontSize: '1rem' }}>Onboard New CBC</h3>
              <button className="btn btn-outline btn-sm" onClick={() => setShowOnboard(false)}>✕ Close</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {['First Name','Last Name','Mobile Number','Email','City','State','Pincode','Company Name','PAN','GST Number'].map(label => (
                <div className="form-group" key={label}>
                  <label>{label}</label>
                  <input type="text" placeholder={`Enter ${label}`} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setShowOnboard(false)}>Cancel</button>
              <button className="btn btn-primary" id="btn-submit-onboard"
                onClick={() => { alert('CBC Onboarding submitted!'); setShowOnboard(false); }}>
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <form className="filter-bar" onSubmit={e => { e.preventDefault(); fetchUsers(); }}>
        <div className="form-group">
          <label>Status</label>
          <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
            <option value="ALL">All</option>
            <option value="APPROVED">Approved</option>
            <option value="PENDING">Pending</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
        <div className="form-group">
          <label>Role</label>
          <select value={filters.role} onChange={e => setFilters(f => ({ ...f, role: e.target.value }))}>
            <option value="ALL">All</option>
            <option value="CBC">CBC</option>
            <option value="CBC Maker">CBC Maker</option>
            <option value="Retailer">Retailer</option>
          </select>
        </div>
        <div className="form-group" style={{ position: 'relative' }}>
          <label>Start Date</label>
          <div style={{ position: 'relative' }}>
            <input type="date" className="date-range-input" value={filters.startDate}
              onChange={e => setFilters(f => ({ ...f, startDate: e.target.value }))} 
              style={{ border: '1px solid #e5e7eb', borderRadius: '4px', padding: '0.5rem 2rem 0.5rem 0.75rem', height: '42px', width: '100%' }} />
            <Calendar size={14} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
          </div>
        </div>
        <div className="form-group" style={{ position: 'relative' }}>
          <label>End Date</label>
          <div style={{ position: 'relative' }}>
            <input type="date" className="date-range-input" value={filters.endDate}
              onChange={e => setFilters(f => ({ ...f, endDate: e.target.value }))} 
              style={{ border: '1px solid #e5e7eb', borderRadius: '4px', padding: '0.5rem 2rem 0.5rem 0.75rem', height: '42px', width: '100%' }} />
            <Calendar size={14} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
          <button type="submit" className="btn btn-primary"><Search size={15}/> Search</button>
          <button type="button" className="btn btn-outline"
            onClick={() => setFilters({ status:'ALL', role:'ALL', startDate:'', endDate:'' })}>
            <RefreshCw size={15}/>
          </button>
        </div>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-wrapper">
        <div className="table-header">
          <span className="table-title">Pending User List</span>
          <span style={{ fontSize: '0.78rem', color: '#888' }}>{users.length} record(s)</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Username</th>
              <th>Role</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading && <tr className="loading-row"><td colSpan="6">Loading...</td></tr>}
            {!loading && users.length === 0 && <tr className="empty-row"><td colSpan="6">No records found.</td></tr>}
            {!loading && users.map((u, i) => (
              <tr key={u.username + i}>
                <td style={{ color: '#aaa', fontSize: '0.78rem' }}>{i + 1}</td>
                <td style={{ fontWeight: 600 }}>{u.username}</td>
                <td>{u.role}</td>
                <td>{u.date}</td>
                <td><StatusBadge status={u.status} /></td>
                <td style={{ display: 'flex', gap: '0.4rem' }}>
                  <button className="btn btn-primary btn-sm" id={`btn-edit-${u.username}`}>Edit</button>
                  <button className="btn btn-outline btn-sm" id={`btn-view-${u.username}`}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MakerDashboard;
