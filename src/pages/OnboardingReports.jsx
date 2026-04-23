import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Download, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  User,
  Calendar,
  CheckCircle2,
  X
} from 'lucide-react';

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
          padding: '0.65rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', 
          backgroundColor: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', fontSize: '0.875rem', color: selected ? '#1a1a1a' : '#9ca3af', minHeight: '42px'
        }}
      >
        <span>{selected || label}</span>
        <ChevronDown size={14} style={{ color: '#6b7280' }} />
      </div>

      {isOpen && (
        <div style={{ 
          position: 'absolute', top: 'calc(100% + 4px)', left: 0, width: 'max-content',
          minWidth: '100%', backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '4px', 
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 100, padding: '4px 0'
        }}>
          {options.map((opt) => (
            <div 
              key={opt}
              onClick={() => { setSelected(opt); setIsOpen(false); if(onChange) onChange(opt); }}
              style={{ 
                padding: '0.65rem 1.5rem 0.65rem 1rem', fontSize: '0.875rem', color: '#4b5563',
                cursor: 'pointer', transition: 'background 0.2s', whiteSpace: 'nowrap'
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

const DownloadModal = ({ onClose }) => (
  <div style={{
    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(2px)'
  }}>
    <div style={{ backgroundColor: '#fff', padding: '3rem 2rem', borderRadius: '8px', width: '400px', textAlign: 'center', position: 'relative' }}>
      <div style={{ 
        width: '80px', height: '80px', backgroundColor: '#e8f5e9', borderRadius: '50%', 
        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto'
      }}>
        <CheckCircle2 size={48} color="#4caf50" strokeWidth={2.5} />
      </div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1a1a1a' }}>Download Complete!</h3>
      <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '2rem' }}>Report has been downloaded successfully.</p>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#f44336', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
          Cancel
        </button>
        <button onClick={onClose} style={{ backgroundColor: '#8b0000', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
          Open
        </button>
      </div>
    </div>
  </div>
);

const OnboardingReports = () => {
  const [reportType, setReportType] = useState('older');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(6);
  const [showModal, setShowModal] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [goToPage, setGoToPage] = useState('9');
  const [filters, setFilters] = useState({ userType: null, status: null });

  const USER_TYPES = ['CBC', 'CBC Maker', 'Master Distributor', 'Distributor', 'Agent'];
  const STATUS_OPTIONS = ['All', 'Approve', 'Pending', 'Reject'];

  const TODAY_DATA = [
    { id: 1, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Carson Darrin', adminId: 'EMP92198', createdDate: '16.07.2023', updatedDate: '15.08.2023' },
    { id: 2, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Ashy Handgun', adminId: 'EMP92198', createdDate: '16.07.2023', updatedDate: '15.08.2023' },
  ];

  const OLDER_DATA = [
    { id: 1, statusDesc: 'Maker', subModule: 'Maker', code: '5028002', phone: '+91 9238732872', priority: 'Bank Privileges' },
    { id: 2, statusDesc: 'Maker', subModule: 'Maker', code: '5028002', phone: '+91 9238732872', priority: 'Bank Privileges' },
    { id: 3, statusDesc: 'Maker', subModule: 'Maker', code: '5028002', phone: '+91 9238732872', priority: 'Bank Privileges' },
    { id: 4, statusDesc: 'Maker', subModule: 'Maker', code: '5028002', phone: '+91 9238732872', priority: 'Bank Privileges' },
    { id: 5, statusDesc: 'Maker', subModule: 'Maker', code: '5028002', phone: '+91 9238732872', priority: 'Bank Privileges' },
  ];

  const handleDownload = () => {
    setShowModal(true);
  };

  return (
    <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
      {showModal && <DownloadModal onClose={() => setShowModal(false)} />}
      
      {/* Breadcrumb & Title */}
      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <p className="page-breadcrumb" style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>Reports / Onboarding Reports</p>
        <h2 className="page-title" style={{ fontSize: '1.2rem', marginTop: '0.4rem', color: '#1a1a1a', fontWeight: 700 }}>Onboarding Reports</h2>
      </div>

      {/* Radio Selection */}
      <div className="radio-group" style={{ marginBottom: '2rem', display: 'flex', gap: '2.5rem' }}>
        <label className="radio-item" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 500 }}>
          <input type="radio" name="reportType" checked={reportType === 'today'} onChange={() => setReportType('today')} style={{ accentColor: '#8b0000', width: '16px', height: '16px' }} />
          Today Report
        </label>
        <label className="radio-item" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 500 }}>
          <input type="radio" name="reportType" checked={reportType === 'older'} onChange={() => setReportType('older')} style={{ accentColor: '#8b0000', width: '16px', height: '16px' }} />
          Older Report
        </label>
      </div>

      {/* Filters Row */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2.5rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: '220px' }}>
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
        
        <div style={{ flex: 1 }} />
        
        {reportType === 'today' && (
          <button onClick={handleDownload} style={{ backgroundColor: '#8b0000', color: '#fff', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', height: '42px' }}>
            <Download size={16} /> Download
          </button>
        )}
      </div>

      {/* Table Section */}
      <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb' }}>
              {reportType === 'today' ? (
                <>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>S. NO.</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>FIELD NAME</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>USERNAME</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>USER ID</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>ADMIN NAME</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>ADMIN ID</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>CREATED DATE</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>UPDATED DATE</th>
                </>
              ) : (
                <>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>STATUS DESCRIPTION</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>SUB-MODULE</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>ID/CODE</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>PHONE NUMBER</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>-</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>PRIORITY</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>-</th>
                  <th style={{ textAlign: 'right', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>DOWNLOAD</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {(reportType === 'today' ? TODAY_DATA : OLDER_DATA).map((item, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #f3f4f6' }}>
                {reportType === 'today' ? (
                  <>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.id}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.fieldName}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.username}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.userId}</td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <User size={14} color="#fff" />
                        </div>
                        <span style={{ fontSize: '0.8rem', color: '#4b5563' }}>{item.adminName}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.adminId}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.createdDate}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.updatedDate}</td>
                  </>
                ) : (
                  <>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.statusDesc}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.subModule}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.code}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.phone}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#4b5563' }}>-</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.priority}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', color: '#4b5563' }}>-</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', textAlign: 'right' }}>
                      <button onClick={handleDownload} style={{ background: 'none', border: 'none', color: '#8b0000', fontWeight: 700, cursor: 'pointer' }}>
                        Download
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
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

export default OnboardingReports;
