import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Download, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  User,
  Calendar,
  CheckCircle2
} from 'lucide-react';

const CustomDropdown = ({ label, options, width = '160px' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);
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
          minHeight: '42px'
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
              onClick={() => { setSelected(opt); setIsOpen(false); }}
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

const DownloadModal = ({ onClose }) => (
  <div style={{
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(2px)'
  }}>
    <div style={{
      backgroundColor: '#fff',
      padding: '3rem 2rem',
      borderRadius: '8px',
      width: '400px',
      textAlign: 'center',
      position: 'relative',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        width: '80px', 
        height: '80px', 
        backgroundColor: '#e8f5e9', 
        borderRadius: '50%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        margin: '0 auto 1.5rem auto'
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

const TransactionReports = () => {
  const [reportType, setReportType] = useState('older');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);

  const TRANSACTION_TYPES = ['AEPS', 'DMT', 'Cashout', 'Commission', 'Wallet', 'Account Opening'];
  const STATUS_OPTIONS = ['All', 'Success', 'InProgress', 'Fail'];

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
        <p className="page-breadcrumb">Reports / Transaction Reports</p>
        <h2 className="page-title" style={{ fontSize: '1.6rem', marginTop: '0.4rem', color: '#1a1a1a', fontWeight: 700 }}>Transaction Reports</h2>
      </div>

      {/* Radio Selection */}
      <div className="radio-group" style={{ marginBottom: '2rem', display: 'flex', gap: '2.5rem' }}>
        <label className="radio-item" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input type="radio" name="reportType" checked={reportType === 'today'} onChange={() => setReportType('today')} />
          Today Report
        </label>
        <label className="radio-item" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input type="radio" name="reportType" checked={reportType === 'older'} onChange={() => setReportType('older')} />
          Older Report
        </label>
      </div>

      {/* Filters Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
          <div style={{ position: 'relative', width: '220px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input type="text" placeholder="Search here" style={{ width: '100%', padding: '0.65rem 0.65rem 0.65rem 2.5rem', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.85rem', height: '42px' }} />
          </div>
          <div style={{ position: 'relative', width: '240px' }}>
            <input type="text" placeholder="Start date   →   End date" style={{ width: '100%', padding: '0.65rem', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.85rem', height: '42px' }} />
            <Calendar size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          </div>
          <CustomDropdown label="Transaction Type" options={TRANSACTION_TYPES} width="180px" />
          <CustomDropdown label="Status" options={STATUS_OPTIONS} width="140px" />
        </div>
        {reportType === 'today' && (
          <button onClick={handleDownload} className="btn btn-primary" style={{ backgroundColor: '#8b0000', gap: '0.6rem', padding: '0 1.5rem', height: '42px', display: 'flex', alignItems: 'center' }}>
            <Download size={18} />
            Download
          </button>
        )}
      </div>

      {/* Table Section */}
      <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb' }}>
              {reportType === 'today' ? (
                <>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>S. NO.</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>FIELD NAME</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>USERNAME</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>USER ID</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>ADMIN NAME</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>ADMIN ID</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>CREATED DATE</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>UPDATED DATE</th>
                </>
              ) : (
                <>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>STATUS DESCRIPTION</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>SUB-MODULE</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>ID/CODE</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>PHONE NUMBER</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>-</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>PRIORITY</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>-</th>
                  <th style={{ textAlign: 'right', padding: '1rem', fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>DOWNLOAD</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {(reportType === 'today' ? TODAY_DATA : OLDER_DATA).map((item, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #f3f4f6' }}>
                {reportType === 'today' ? (
                  <>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.id}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.fieldName}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.username}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.userId}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <User size={18} color="#fff" />
                        </div>
                        {item.adminName}
                      </div>
                    </td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.adminId}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.createdDate}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.updatedDate}</td>
                  </>
                ) : (
                  <>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.statusDesc}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.subModule}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.code}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.phone}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>-</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>{item.priority}</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem' }}>-</td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.875rem', textAlign: 'right' }}>
                      <button onClick={handleDownload} style={{ background: 'none', border: 'none', color: '#8b0000', fontWeight: 600, cursor: 'pointer' }}>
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
      <div className="pagination" style={{ borderTop: '1px solid #f3f4f6', padding: '1.5rem 0' }}>
        <div className="rows-per-page">
          Row per page
          <select value={rowsPerPage} onChange={e => setRowsPerPage(e.target.value)} style={{ margin: '0 0.5rem', border: '1px solid #e5e7eb', borderRadius: '4px', padding: '2px 4px' }}>
            <option value={10}>10</option>
          </select>
          <span style={{ marginLeft: '1rem' }}>Go to</span>
          <input type="text" defaultValue={9} style={{ width: '36px', padding: '0.25rem', textAlign: 'center', border: '1px solid #e5e7eb', borderRadius: '4px', marginLeft: '0.5rem' }} />
        </div>
        <div className="pagination-controls">
          <button className="pagination-btn"><ChevronLeft size={16} /></button>
          <span className="page-number">1</span>
          <span style={{ color: '#9ca3af', margin: '0 0.5rem' }}>...</span>
          <span className="page-number">4</span>
          <span className="page-number">5</span>
          <span className="page-number active">6</span>
          <span className="page-number">7</span>
          <span className="page-number">8</span>
          <span style={{ color: '#9ca3af', margin: '0 0.5rem' }}>...</span>
          <span className="page-number">50</span>
          <button className="pagination-btn"><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
};

export default TransactionReports;
