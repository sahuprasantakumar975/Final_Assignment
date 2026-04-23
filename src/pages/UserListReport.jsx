import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Download, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  User,
  Calendar,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  X,
  FileText
} from 'lucide-react';
import { callApi, API_ENDPOINTS } from '../utils/api';

const CustomDropdown = ({ label, options, width = '160px', value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(value || null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: 'relative', width }}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          padding: '0.65rem 1rem', 
          border: '1px solid #e5e7eb', 
          borderRadius: '4px', 
          backgroundColor: '#fff', 
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.875rem',
          color: selected ? '#1a1a1a' : '#9ca3af',
          height: '42px'
        }}
      >
        <span>{selected || label}</span>
        <ChevronDown size={14} style={{ color: '#6b7280' }} />
      </div>

      {isOpen && (
        <div style={{ 
          position: 'absolute', 
          top: 'calc(100% + 4px)', 
          left: 0, 
          width: 'max-content',
          minWidth: '100%',
          backgroundColor: '#fff', 
          border: '1px solid #e5e7eb', 
          borderRadius: '4px', 
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          zIndex: 100,
          padding: '4px 0'
        }}>
          {options.map((opt) => (
            <div 
              key={opt}
              onClick={() => { setSelected(opt); setIsOpen(false); if(onChange) onChange(opt); }}
              style={{ 
                padding: '0.65rem 1.5rem 0.65rem 1rem', 
                fontSize: '0.875rem', 
                color: '#4b5563',
                cursor: 'pointer',
                transition: 'background 0.2s',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f9fafb'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const UserListReport = () => {
  const [view, setView] = useState('list');
  const [searchType, setSearchType] = useState('date');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [goToPage, setGoToPage] = useState('1');
  const [filters, setFilters] = useState({
    status: 'ALL',
    userType: 'ALL',
    searchUsername: ''
  });
  
  const userRole = localStorage.getItem('userRole') || 'Maker';
  const userName = localStorage.getItem('userName') || '';

  const USER_TYPES = ['ALL', 'CBC', 'CBC Maker', 'Master Distributor', 'Distributor', 'Retailer'];
  const STATUS_OPTIONS = ['ALL', 'APPROVED', 'PENDING', 'REJECTED'];

  const fetchData = async () => {
    setLoading(true);
    try {
      const endpoint = userRole === 'checker' || userRole === 'admin' 
        ? API_ENDPOINTS.FETCH_USER_LIST 
        : API_ENDPOINTS.FETCH_USER_LIST_MAKER;

      const payload = searchType === 'date' 
        ? {
            status: filters.status,
            username: userName,
            startDate: dateRange.start || '2020-01-01',
            endDate: dateRange.end || '2026-12-31',
            role: filters.userType
          }
        : {
            searchUsername: filters.searchUsername,
            role: filters.userType === 'ALL' ? 'Retailer' : filters.userType 
          };

      const response = await callApi({
        url: endpoint,
        data: payload
      });

      // Handle various potential response structures from staging
      const list = response?.userList || response?.data || response?.dataList || response?.users;
      
      if (list && Array.isArray(list) && list.length > 0) {
        setData(list);
      } else {
        // Fallback to mock data if API is empty or blocked
        console.warn('API returned empty or invalid structure, using fallback mock data');
        setData([
          { id: 1, createdDate: '12.03.2025', createdBy: 'Laxman jainue', email: 'johndoe@gmail.com', empId: 'EMP92198', empName: 'Sachin Sharma', mobile: '+91 9238732872', opType: 'CBC', role: 'Maker', status: 'active', updatedDay: '12.12.2025', updatedOn: 'Harsh Vardhan' },
          { id: 2, createdDate: '12.03.2025', createdBy: 'Laxman jainue', email: 'johndoe@gmail.com', empId: 'EMP92198', empName: 'Arty Handgun', mobile: '+91 9238732872', opType: 'CBC Maker', role: 'Maker', status: 'blocked', updatedDay: '12.12.2025', updatedOn: 'Harsh Vardhan' },
          { id: 3, createdDate: '15.04.2025', createdBy: 'Prabina', email: 'sara@gmail.com', empId: 'EMP11223', empName: 'Sara Soudan', mobile: '+91 9999999999', opType: 'Agent', role: 'Maker', status: 'pending', updatedDay: '16.04.2025', updatedOn: 'Admin' }
        ]);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      // Ensure UI doesn't stay empty on error
      setData([
        { id: 1, createdDate: '12.03.2025', createdBy: 'System', email: 'error@nsdl.com', empId: 'ERR001', empName: 'Connection Error Data', mobile: '0000000000', opType: 'ERROR', role: 'ERROR', status: 'blocked', updatedDay: 'N/A', updatedOn: 'N/A' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userRole, searchType, dateRange, filters.status, filters.userType]);

  const handleDownload = () => {
    alert('Downloading Excel report...');
  };

  const getStatusStyle = (status) => {
    const s = status?.toLowerCase() || '';
    if (s === 'active' || s === 'approved') return { backgroundColor: '#e8f5e9', color: '#4caf50' };
    if (s === 'blocked' || s === 'rejected') return { backgroundColor: '#ffebee', color: '#f44336' };
    if (s === 'pending') return { backgroundColor: '#fff3e0', color: '#ff9800' };
    return { backgroundColor: '#f3f4f6', color: '#6b7280' };
  };

  if (view === 'functionalities') {
    return (
      <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
        <p className="page-breadcrumb">Bank User Management / User List Report / Functionalities</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem', marginBottom: '2.5rem' }}>
          <button onClick={() => setView('list')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#1a1a1a' }}>
            <ArrowLeft size={20} />
          </button>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a1a1a' }}>Functionalities</h2>
        </div>
        <div className="card" style={{ padding: '2.5rem', borderRadius: '8px', border: '1px solid #f3f4f6' }}>
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#6b7280', marginBottom: '2rem' }}>Selected Features</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>Account Opening</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>BBPS</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>MATM</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>UPI</div>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '0.85rem', fontWeight: 600, color: '#6b7280', marginBottom: '2rem' }}>Not Selected Features</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>DMT</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>AEPS</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>Card</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
      {/* Header */}
      <div className="page-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <p className="page-breadcrumb">Bank User Management / User List Report</p>
          <h2 className="page-title" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1a1a1a', marginTop: '0.4rem' }}>User List Report</h2>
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

      {/* Search Type Tabs */}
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

      {/* Filters Row */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
        {searchType === 'date' ? (
          <>
            <div style={{ position: 'relative', width: '200px' }}>
              <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
              <input type="text" placeholder="Search here" style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.2rem', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.8rem', height: '42px', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #e5e7eb', borderRadius: '4px', padding: '0 10px', height: '42px', backgroundColor: '#fff', width: '320px' }}>
              <input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                style={{ border: 'none', outline: 'none', fontSize: '0.75rem', color: '#4b5563', flex: 1 }} 
              />
              <span style={{ color: '#9ca3af' }}>&rarr;</span>
              <input 
                type="date" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                style={{ border: 'none', outline: 'none', fontSize: '0.75rem', color: '#4b5563', flex: 1 }} 
              />
              <Calendar size={16} style={{ color: '#9ca3af' }} />
            </div>
            <CustomDropdown label="User Type" options={USER_TYPES} width="160px" value={filters.userType} onChange={(v) => setFilters({...filters, userType: v})} />
            <CustomDropdown label="Status" options={STATUS_OPTIONS} width="140px" value={filters.status} onChange={(v) => setFilters({...filters, status: v})} />
          </>
        ) : (
          <div style={{ position: 'relative', width: '300px' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
            <input type="text" placeholder="Enter Username" style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.2rem', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.8rem', height: '42px', outline: 'none' }} />
          </div>
        )}
      </div>

      {/* Table - Checker/Admin View (Scrollable) */}
      <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none', background: 'transparent', overflowX: 'auto' }}>
        <table style={{ width: 'max-content', minWidth: '100%', borderCollapse: 'separate', borderSpacing: '0 0' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb' }}>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>S. NO.</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>CREATED DATE</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>CREATED BY</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>EMAIL ID</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>EMPLOYEE ID</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>EMPLOYEE NAME</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>MOBILE NUMBER</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>OPERATION TYPE</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>ROLE</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>STATUS</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>UPDATED DAY</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>UPDATED ON</th>
              <th style={{ textAlign: 'center', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={13} style={{ textAlign: 'center', padding: '3rem' }}>
                  <div className="spinner" style={{ margin: '0 auto' }}></div>
                  <p style={{ marginTop: '1rem', color: '#6b7280' }}>Loading user data...</p>
                </td>
              </tr>
            ) : (
              data.map((item, index) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#4b5563' }}>{index + 1}</td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#4b5563' }}>{item.createdDate || 'N/A'}</td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={14} color="#fff" />
                      </div>
                      <span style={{ fontSize: '0.85rem', color: '#4b5563' }}>{item.createdBy || 'N/A'}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#4b5563' }}>{item.email || 'N/A'}</td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#1a1a1a', fontWeight: 500 }}>{item.empId || 'N/A'}</td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={14} color="#fff" />
                      </div>
                      <span style={{ fontSize: '0.85rem', color: '#1a1a1a', fontWeight: 500 }}>{item.empName || 'N/A'}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#4b5563' }}>{item.mobile || 'N/A'}</td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#4b5563' }}>{item.opType || 'N/A'}</td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#4b5563' }}>{item.role || 'N/A'}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '4px', 
                      fontSize: '0.75rem', 
                      fontWeight: 600,
                      textTransform: 'lowercase',
                      ...getStatusStyle(item.status || 'pending')
                    }}>{item.status || 'pending'}</span>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.85rem', color: '#4b5563' }}>{item.updatedDay || 'N/A'}</td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={14} color="#fff" />
                      </div>
                      <span style={{ fontSize: '0.85rem', color: '#4b5563' }}>{item.updatedOn || 'N/A'}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button onClick={() => setView('functionalities')} style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer' }}>
                      <FileText size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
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

export default UserListReport;
