import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Download, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Calendar,
  X
} from 'lucide-react';
import { callApi, API_ENDPOINTS } from '../utils/api';

const SortArrows = () => (
  <div style={{ display: 'inline-flex', flexDirection: 'column', verticalAlign: 'middle', marginLeft: '4px', opacity: 0.3 }}>
    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ marginBottom: '-2px' }}><polyline points="18 15 12 9 6 15"/></svg>
    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="6 9 12 15 18 9"/></svg>
  </div>
);

const ActionModal = ({ type, onClose, onConfirm, username, role }) => {
  const isApprove = type === 'approve';
  const [remarks, setRemarks] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!remarks.trim()) return alert('Please enter remarks');
    setLoading(true);
    try {
      let endpoint = API_ENDPOINTS.UPDATE_STATUS_CBC;
      if (role === 'CBC Maker') endpoint = API_ENDPOINTS.UPDATE_STATUS_CBC_MAKER;
      else if (role === 'Agent' || role === 'Retailer') endpoint = API_ENDPOINTS.UPDATE_STATUS_AGENT;

      const response = await callApi({
        url: endpoint,
        data: {
          status: isApprove ? 'APPROVED' : 'REJECTED',
          remarks: {
            comments: remarks,
            description: remarks
          },
          token: localStorage.getItem('authToken') || '',
          username: username
        }
      });

      if (response.status === 'SUCCESS' || response.success) {
        onConfirm();
      } else {
        alert(response.message || 'Operation failed');
      }
    } catch (err) {
      console.error('Status update error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(2px)',
      paddingTop: '5rem'
    }}>
      <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '4px', width: '450px', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', right: '1rem', top: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626' }}>
          <X size={20} />
        </button>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', color: '#1a1a1a' }}>
          {isApprove ? 'Reason for Approval' : 'Reason for Rejection'}
        </h3>
        <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>Remarks</p>
        <textarea 
          placeholder="Enter Remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          style={{ 
            width: '100%', height: '120px', padding: '1rem', border: '1px solid #e5e7eb', 
            borderRadius: '4px', resize: 'none', fontSize: '0.9rem', marginBottom: '2rem', outline: 'none'
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '2rem', alignItems: 'center' }}>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#dc2626', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading}
            style={{ 
              backgroundColor: '#8b0000', color: '#fff', border: 'none', 
              padding: '0.75rem 2.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Processing...' : (isApprove ? 'Approve' : 'Reject')}
          </button>
        </div>
      </div>
    </div>
  );
};

const CheckerDashboard = () => {
  const [searchType, setSearchType] = useState('name');
  const [modalData, setModalData] = useState(null);
  const [rowsPerPage, setRowsPerPage] = useState(3);
  const [currentPage, setCurrentPage] = useState(6);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [goToPage, setGoToPage] = useState('9');
  
  const userRole = localStorage.getItem('userRole') || 'Maker';
  const userName = localStorage.getItem('userName') || '';

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await callApi({
        url: API_ENDPOINTS.FETCH_USER_LIST,
        data: {
          status: 'PENDING',
          username: userName,
          startDate: dateRange.start || '2023-01-01',
          endDate: dateRange.end || '2026-12-31',
          role: 'ALL'
        }
      });
      if (response && (response.userList || response.data)) {
        setData(response.userList || response.data);
      } else {
        setData([
          { id: 1, firstName: 'Krishna', lastName: 'Das', userName: 'SP028', mobile: '809829919', email: 'Krishna@gmail.com', role: 'Maker', date: '19/06/2024', status: 'Active' },
          { id: 2, firstName: 'Krishna', lastName: 'Das', userName: 'SP028', mobile: '809829919', email: 'Krishna@gmail.com', role: 'Maker', date: '19/06/2024', status: 'Active' },
          { id: 3, firstName: 'Krishna', lastName: 'Das', userName: 'SP028', mobile: '809829919', email: 'Krishna@gmail.com', role: 'Maker', date: '19/06/2024', status: 'Active' }
        ]);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [dateRange]);

  const handleDownload = () => {
    alert('Downloading Excel report...');
  };

  return (
    <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
      {modalData && (
        <ActionModal 
          type={modalData.type} 
          username={modalData.username} 
          role={modalData.role}
          onClose={() => setModalData(null)} 
          onConfirm={() => { setModalData(null); fetchRequests(); }} 
        />
      )}

      <div className="page-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <p className="page-breadcrumb" style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>User Management / User Request</p>
          <h2 className="page-title" style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1a1a1a' }}>User Request</h2>
        </div>
        <button 
          onClick={handleDownload}
          style={{ 
            backgroundColor: '#8b0000', color: '#fff', border: 'none', 
            padding: '0.6rem 1.5rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.85rem',
            display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'
          }}
        >
          <Download size={16} /> Download Excel
        </button>
      </div>

      <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: '#1a1a1a' }}>
          <input type="radio" checked={searchType === 'date'} onChange={() => setSearchType('date')} style={{ accentColor: '#8b0000', width: '16px', height: '16px' }} />
          Search by Date Range
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: '#1a1a1a' }}>
          <input type="radio" checked={searchType === 'name'} onChange={() => setSearchType('name')} style={{ accentColor: '#8b0000', width: '16px', height: '16px' }} />
          Search by User Name
        </label>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2.5rem', padding: '1.5rem', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #f3f4f6' }}>
        {searchType === 'name' ? (
          <div style={{ position: 'relative', width: '260px' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
            <input type="text" placeholder="Search User Name" style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.2rem', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.8rem', outline: 'none' }} />
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid #e5e7eb', borderRadius: '4px', padding: '0.4rem 1rem', width: '400px' }}>
            <input 
              type="date" 
              value={dateRange.start}
              onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
              style={{ border: 'none', outline: 'none', fontSize: '0.85rem', color: '#4b5563', flex: 1 }} 
            />
            <span style={{ color: '#9ca3af' }}>&rarr;</span>
            <input 
              type="date" 
              value={dateRange.end}
              onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
              style={{ border: 'none', outline: 'none', fontSize: '0.85rem', color: '#4b5563', flex: 1 }} 
            />
            <Calendar size={18} style={{ color: '#9ca3af' }} />
          </div>
        )}
      </div>

      <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb' }}>
              <th style={{ width: '50px', padding: '1rem' }}>
                <input type="checkbox" style={{ accentColor: '#8b0000', width: '16px', height: '16px' }} />
              </th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>first Name <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>Last Name <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>User Name <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>Mobile No. <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>Email ID <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>Role <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>Date Created <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>Status <SortArrows/></th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#4b5563', fontWeight: 600 }}>Action <SortArrows/></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={10} style={{ textAlign: 'center', padding: '4rem' }}><div className="spinner" style={{ margin: '0 auto' }}></div></td></tr>
            ) : (
              data.map((item, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '1rem' }}>
                    <input type="checkbox" checked={idx === 2} style={{ accentColor: '#8b0000', width: '16px', height: '16px' }} />
                  </td>
                  <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#1a1a1a' }}>{item.firstName}</td>
                  <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#1a1a1a' }}>{item.lastName}</td>
                  <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#1a1a1a' }}>{item.userName}</td>
                  <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#1a1a1a' }}>{item.mobile}</td>
                  <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#1a1a1a' }}>{item.email}</td>
                  <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#1a1a1a' }}>{item.role}</td>
                  <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#1a1a1a' }}>{item.date}</td>
                  <td style={{ padding: '1.2rem 1rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#52c41a', fontWeight: 500 }}>{item.status}</span>
                  </td>
                  <td style={{ padding: '1.2rem 1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      {userRole === 'Checker' ? (
                        <>
                          <span 
                            onClick={() => setModalData({ type: 'approve', username: item.userName, role: item.role })}
                            style={{ color: '#8b0000', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                          >
                            Approve
                          </span>
                          <span 
                            onClick={() => setModalData({ type: 'reject', username: item.userName, role: item.role })}
                            style={{ color: '#8b0000', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                          >
                            Reject
                          </span>
                        </>
                      ) : (
                        <span style={{ color: '#8b0000', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>View Details</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', marginTop: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.75rem', color: '#9ca3af' }}>
          Row per page
          <div style={{ position: 'relative' }}>
            <select value={rowsPerPage} onChange={e => setRowsPerPage(e.target.value)} style={{ padding: '4px 20px 4px 8px', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.75rem', appearance: 'none', backgroundColor: '#fff', outline: 'none', color: '#1a1a1a' }}>
              {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(val => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
            <ChevronDown size={12} style={{ position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9ca3af' }} />
          </div>
          <span style={{ marginLeft: '1rem' }}>Go to</span>
          <input 
            type="text" 
            value={goToPage}
            onChange={(e) => setGoToPage(e.target.value)}
            style={{ width: '36px', height: '28px', padding: '0 4px', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.75rem', outline: 'none', textAlign: 'center' }} 
          />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            style={{ border: 'none', background: 'none', padding: '4px', borderRadius: '4px', color: currentPage === 1 ? '#e5e7eb' : '#4b5563', cursor: 'pointer' }}
          >
            <ChevronLeft size={16}/>
          </button>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '...', 50].map((p, i) => (
            <span 
              key={i} 
              onClick={() => typeof p === 'number' && setCurrentPage(p)}
              style={{ 
                padding: '4px 10px', fontSize: '0.8rem', cursor: p === '...' ? 'default' : 'pointer',
                color: currentPage === p ? '#8b0000' : '#4b5563', 
                border: currentPage === p ? '1px solid #8b0000' : 'none', 
                borderRadius: '4px', fontWeight: currentPage === p ? 700 : 400 
              }}
            >
              {p}
            </span>
          ))}
          <button 
            disabled={currentPage === 50}
            onClick={() => setCurrentPage(prev => prev + 1)}
            style={{ border: 'none', background: 'none', padding: '4px', borderRadius: '4px', color: currentPage === 50 ? '#e5e7eb' : '#4b5563', cursor: 'pointer' }}
          >
            <ChevronRight size={16}/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckerDashboard;
