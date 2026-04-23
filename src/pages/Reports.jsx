import { Download, Search, FileText, Calendar, ChevronDown, User, ArrowLeft } from 'lucide-react';

const REPORT_TYPES = [
  { value: 'dmt',             label: 'DMT Report' },
  { value: 'aeps',            label: 'AEPS Report' },
  { value: 'commission',      label: 'Commission Report' },
  { value: 'cashout',         label: 'Cashout Report' },
  { value: 'wallet',          label: 'Wallet Report' },
  { value: 'account_opening', label: 'Account Opening Report' },
  { value: 'onboarding',      label: 'Onboarding Report' },
];

const MOCK_DATA = {
  dmt:        [{ id:'TXN001', date:'10/05/2024', amount:5000, status:'SUCCESS' },{ id:'TXN002', date:'11/05/2024', amount:2000, status:'FAILED' }],
  aeps:       [{ id:'APS001', date:'10/05/2024', amount:3000, status:'SUCCESS' }],
  commission: [{ id:'COM001', date:'10/05/2024', amount:150,  status:'SUCCESS' }],
  cashout:    [{ id:'CSH001', date:'10/05/2024', amount:8000, status:'SUCCESS' }],
};

const Reports = () => {
  const [reportType, setReportType] = useState('dmt');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [loading,    setLoading]    = useState(false);
  const [results,    setResults]    = useState(null);
  const [error,      setError]      = useState('');

  const formatDate = (d) => {
    if (!d) return '';
    const [y, m, day] = d.split('-');
    return `${day}/${m}/${y}`;
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    const payload = {
      'Start Date': formatDate(dateRange.start),
      'End Date':   formatDate(dateRange.end),
      'User Name':  localStorage.getItem('userName') || '',
    };

    try {
      let res;
      switch (reportType) {
        case 'dmt':             res = await ApiService.dmtReport(payload);            break;
        case 'aeps':            res = await ApiService.aepsReport(payload);           break;
        case 'commission':      res = await ApiService.commissionReport(payload);    break;
        case 'cashout':         res = await ApiService.cashoutReport(payload);       break;
        case 'wallet':          res = await ApiService.walletReport(payload);        break;
        case 'account_opening': res = await ApiService.accountOpeningReport(payload); break;
        case 'onboarding':      res = await ApiService.onboardingReport(payload);     break;
        default: break;
      }
      if (res?.data?.length) {
        setResults(res.data);
      } else {
        throw new Error('Empty response');
      }
    } catch {
      setError('API unavailable – showing demo data.');
      setTimeout(() => {
        setResults(MOCK_DATA[reportType]);
        setLoading(false);
      }, 500);
      return;
    }
    setLoading(false);
  };

  const handleExport = () => {
    if (!results) return;
    alert('Exporting data as CSV...');
  };

  const totalAmount = results ? results.reduce((s, r) => s + Number(r.amount || 0), 0) : 0;
  const successCount = results ? results.filter(r => r.status === 'SUCCESS').length : 0;

  return (
    <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
      {/* Header */}
      <div className="page-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <p className="page-breadcrumb" style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>Home / Reports</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.4rem' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#1a1a1a' }}>
              <ArrowLeft size={20} />
            </button>
            <h2 className="page-title" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1a1a1a' }}>Transaction Reports</h2>
          </div>
        </div>
        {results && (
          <button 
            onClick={handleExport}
            style={{ 
              backgroundColor: '#fff', color: '#8b0000', border: '1px solid #8b0000', 
              padding: '0.6rem 1.5rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.85rem',
              display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'
            }}
          >
            <Download size={16} /> Export CSV
          </button>
        )}
      </div>

      {/* Filters Row */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2.5rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: '220px' }}>
          <select 
            value={reportType} 
            onChange={e => setReportType(e.target.value)}
            style={{ 
              width: '100%', padding: '0.65rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', 
              fontSize: '0.85rem', height: '42px', appearance: 'none', outline: 'none' 
            }}
          >
            {REPORT_TYPES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
          <ChevronDown size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9ca3af' }} />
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

        <button 
          onClick={handleGenerate}
          disabled={loading}
          style={{ 
            backgroundColor: '#8b0000', color: '#fff', border: 'none', 
            padding: '0 2rem', borderRadius: '4px', fontWeight: 600, fontSize: '0.85rem',
            height: '42px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
          }}
        >
          <Search size={16} /> {loading ? 'Processing...' : 'Search'}
        </button>
      </div>

      {error && <div style={{ color: '#8b0000', fontSize: '0.85rem', marginBottom: '1.5rem', fontWeight: 500 }}>{error}</div>}

      {results && (
        <>
          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div className="card" style={{ padding: '1.5rem', textAlign: 'center', backgroundColor: '#fff', border: '1px solid #f3f4f6', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase' }}>Total Records</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1a1a1a' }}>{results.length}</div>
            </div>
            <div className="card" style={{ padding: '1.5rem', textAlign: 'center', backgroundColor: '#fff', border: '1px solid #f3f4f6', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase' }}>Successful</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981' }}>{successCount}</div>
            </div>
            <div className="card" style={{ padding: '1.5rem', textAlign: 'center', backgroundColor: '#fff', border: '1px solid #f3f4f6', borderRadius: '8px' }}>
              <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase' }}>Total Amount</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#8b0000' }}>₹{totalAmount.toLocaleString('en-IN')}</div>
            </div>
          </div>

          {/* Table */}
          <div className="table-wrapper" style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f9fafb' }}>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>S. NO.</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>TRANSACTION ID</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>DATE</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>AMOUNT (₹)</th>
                  <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {results.map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{idx + 1}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#1a1a1a', fontWeight: 600 }}>{item.id}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#4b5563' }}>{item.date}</td>
                    <td style={{ padding: '1rem', fontSize: '0.8rem', color: '#1a1a1a', fontWeight: 600 }}>₹{Number(item.amount).toLocaleString('en-IN')}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700,
                        backgroundColor: item.status === 'SUCCESS' ? '#e8f5e9' : '#ffebee',
                        color: item.status === 'SUCCESS' ? '#10b981' : '#ef4444'
                      }}>
                        {item.status}
                      </span>
                    </td>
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
                <select value={10} style={{ padding: '4px 20px 4px 8px', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.75rem', appearance: 'none', backgroundColor: '#fff', outline: 'none', color: '#1a1a1a' }}>
                  {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(val => (
                    <option key={val} value={val}>{val}</option>
                  ))}
                </select>
                <ChevronDown size={12} style={{ position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9ca3af' }} />
              </div>
              <span style={{ marginLeft: '1rem' }}>Go to</span>
              <input 
                type="text" 
                defaultValue="1"
                style={{ width: '36px', height: '28px', padding: '0 4px', border: '1px solid #e5e7eb', borderRadius: '4px', fontSize: '0.75rem', outline: 'none', textAlign: 'center' }} 
              />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <button disabled style={{ border: 'none', background: 'none', padding: '4px', borderRadius: '4px', color: '#e5e7eb', cursor: 'default' }}>
                <ChevronLeft size={16}/>
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '...', 50].map((p, i) => (
                <span 
                  key={i} 
                  style={{ 
                    padding: '4px 10px', fontSize: '0.8rem', cursor: p === '...' ? 'default' : 'pointer',
                    color: p === 1 ? '#8b0000' : '#4b5563', 
                    border: p === 1 ? '1px solid #8b0000' : 'none', 
                    borderRadius: '4px', fontWeight: p === 1 ? 700 : 400 
                  }}
                >
                  {p}
                </span>
              ))}
              <button style={{ border: 'none', background: 'none', padding: '4px', borderRadius: '4px', color: '#4b5563', cursor: 'pointer' }}>
                <ChevronRight size={16}/>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Reports;
