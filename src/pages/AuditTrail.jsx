import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  User,
  Calendar,
  ArrowLeft
} from 'lucide-react';

const MOCK_DATA = [
  { id: 1, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Carson Darrin', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
  { id: 2, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Ashy Handgun', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
  { id: 3, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Larry Doe', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
  { id: 4, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Carson Darrin', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
  { id: 5, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Sara Soudan', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
  { id: 6, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Joseph William', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
  { id: 7, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Penjani Inyene', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
  { id: 8, fieldName: 'john_doe', username: 'john_doe', userId: 'EMP92198', adminName: 'Omar Darobe', adminId: 'EMP92198', createdDate: '16.07.2025', updatedDate: '15.08.2025' },
];

const AuditTrail = () => {
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(6);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [goToPage, setGoToPage] = useState('9');

  const handleDownload = () => {
    alert('Downloading Excel report...');
  };

  return (
    <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
      {/* Breadcrumb & Title */}
      <div className="page-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <p className="page-breadcrumb" style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>Bank User Management / Audit Trail</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#1a1a1a' }}>
              <ArrowLeft size={20} />
            </button>
            <h2 className="page-title" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1a1a1a' }}>Audit Trail</h2>
          </div>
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

      {/* Filters Row */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2.5rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: '220px' }}>
          <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
          <input 
            type="text" 
            placeholder="Search here" 
            style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.2rem', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.8rem', height: '42px', outline: 'none' }} 
          />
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
        <div style={{ width: '200px' }}>
          <input 
            type="text" 
            placeholder="User Name" 
            style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.8rem', height: '42px', outline: 'none' }} 
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb' }}>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>S. NO.</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>FIELD NAME</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>USERNAME</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>USER ID</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>ADMIN NAME</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>ADMIN ID</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>CREATED DATE</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>UPDATED DATE</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_DATA.map((item, index) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{index + 1}</td>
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

export default AuditTrail;
