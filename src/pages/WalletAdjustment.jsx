import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ChevronDown,
  CheckCircle2
} from 'lucide-react';

const CustomDropdown = ({ label, options, width = '100%', value, onChange }) => {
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
          padding: '0.75rem 1rem', 
          border: '1px solid #e5e7eb', 
          borderRadius: '4px', 
          backgroundColor: '#fff', 
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.875rem',
          color: selected ? '#1a1a1a' : '#9ca3af',
          height: '45px'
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
          width: '100%', 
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
                padding: '0.75rem 1rem', 
                fontSize: '0.875rem', 
                color: '#4b5563',
                cursor: 'pointer',
                transition: 'background 0.2s'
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

const SuccessModal = ({ onClose }) => (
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
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '2rem', color: '#1a1a1a' }}>Wallet Updated Successfully!</h3>
      
      <button 
        onClick={onClose} 
        style={{ 
          backgroundColor: '#8b0000', 
          color: '#fff', 
          border: 'none', 
          width: '100%',
          padding: '0.75rem', 
          borderRadius: '4px', 
          fontWeight: 600, 
          cursor: 'pointer', 
          fontSize: '0.9rem' 
        }}
      >
        Done
      </button>
    </div>
  </div>
);

const WalletAdjustment = () => {
  const [searchUser, setSearchUser] = useState('AGT435421');
  const [showModal, setShowModal] = useState(false);
  
  return (
    <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
      {showModal && <SuccessModal onClose={() => setShowModal(false)} />}

      {/* Page Header */}
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h2 className="page-title" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a1a1a' }}>Wallet Adjustment</h2>
      </div>

      {/* Top Search Section */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', border: '1px solid #f3f4f6', borderRadius: '8px' }}>
        <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>User Name</p>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Enter User Name" 
            value={searchUser}
            onChange={(e) => setSearchUser(e.target.value)}
            style={{ 
              flex: 1, 
              padding: '0.75rem 1rem', 
              border: '1px solid #e5e7eb', 
              borderRadius: '4px',
              fontSize: '0.9rem',
              height: '45px'
            }} 
          />
          <button style={{ backgroundColor: '#8b0000', color: '#fff', border: 'none', padding: '0 2rem', height: '45px', borderRadius: '4px', fontWeight: 600, cursor: 'pointer' }}>
            Search
          </button>
        </div>
      </div>

      {/* Details Form Section */}
      <div className="card" style={{ padding: '2rem', border: '1px solid #f3f4f6', borderRadius: '8px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '2rem' }}>Please Enter all the Details</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Row 1 */}
          <div>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>User Name</p>
            <input 
              type="text" 
              value="AGT435421" 
              readOnly
              style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', backgroundColor: '#f9fafb', color: '#6b7280', height: '45px' }} 
            />
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>Name</p>
            <input 
              type="text" 
              value="Prabina Hota" 
              readOnly
              style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', backgroundColor: '#f9fafb', color: '#6b7280', height: '45px' }} 
            />
          </div>

          {/* Row 2 */}
          <div>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>Types of Operations</p>
            <CustomDropdown 
              label="Select Operations" 
              options={['Credit', 'Debit']} 
              value="Credit"
            />
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>Amount</p>
            <input 
              type="text" 
              defaultValue="500"
              placeholder="Enter Amount" 
              style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '45px' }} 
            />
          </div>

          {/* Row 3 */}
          <div>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>Wallet</p>
            <CustomDropdown 
              label="Select Wallet" 
              options={['Wallet 1', 'Wallet 2', 'Wallet 3']} 
              value="Wallet 2"
            />
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>Remark</p>
            <input 
              type="text" 
              defaultValue="Test"
              placeholder="Enter Remark" 
              style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '45px' }} 
            />
          </div>
        </div>

        {/* Footer Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '2rem', marginTop: '3rem' }}>
          <button style={{ background: 'none', border: 'none', color: '#f44336', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
            Cancel
          </button>
          <button 
            onClick={() => setShowModal(true)}
            style={{ backgroundColor: '#8b0000', color: '#fff', border: 'none', padding: '0.75rem 2.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalletAdjustment;
