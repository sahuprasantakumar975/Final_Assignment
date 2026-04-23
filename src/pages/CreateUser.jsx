import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  X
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

const ConfirmModal = ({ onConfirm, onCancel }) => (
  <div style={{
    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(2px)',
    paddingTop: '5rem'
  }}>
    <div style={{ backgroundColor: '#fff', padding: '2.5rem', borderRadius: '4px', width: '480px', textAlign: 'left', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: '#1a1a1a' }}>Are you sure you want to Create this User?</h3>
      <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: 1.6, marginBottom: '2.5rem' }}>
        Please review all the entered details carefully before confirming, as creating this user will permanently add them to the system.
      </p>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '2rem', alignItems: 'center' }}>
        <button onClick={onCancel} style={{ background: 'none', border: 'none', color: '#dc2626', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>NO</button>
        <button onClick={onConfirm} style={{ backgroundColor: '#8b0000', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>Yes Create</button>
      </div>
    </div>
  </div>
);

const SuccessModal = ({ onClose }) => (
  <div style={{
    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(2px)',
    paddingTop: '5rem'
  }}>
    <div style={{ backgroundColor: '#fff', borderRadius: '4px', width: '420px', textAlign: 'center', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
      <div style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <img src="https://bankpratinidhi.nsdlbank.co.in/pictures/assets/bank.png" alt="NSDL" style={{ height: '24px' }} />
        </div>
        <div style={{ width: '80px', height: '80px', backgroundColor: '#ecfdf5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
          <div style={{ width: '60px', height: '60px', backgroundColor: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={40} color="#fff" />
          </div>
        </div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '2rem', color: '#1a1a1a' }}>User Created Successfully!</h3>
        <button 
          onClick={onClose} 
          style={{ backgroundColor: '#52c41a', color: '#fff', border: 'none', width: '100%', padding: '0.85rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', fontSize: '1rem' }}
        >
          Done
        </button>
      </div>
    </div>
  </div>
);

const CreateUser = () => {
  const [step, setStep] = useState(1);
  const [modalState, setModalState] = useState('none');
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', username: '', mobile: '', email: '', adminName: '', addr1: '', addr2: '', city: '', pin: '',
    ceoName: '', companyName: '', corporatePin: '', fax: '', corporateAdminName: '', corporateAdminEmail: '', corporateAdminMobile: '',
    busAddr1: '', busAddr2: '', country: '', state: '', city2: '', pin2: '', accountNo: '', gst: '', telephone: '',
    fee: '', entityId: '', staffCount: '', agreementFrom: '', agreementTo: '', pan: '',
    incAddr1: '', incAddr2: '', incCountry: '', incState: '', incCity: '', incPin: ''
  });

  const handleInputChange = (e, field) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const renderStep1 = () => (
    <div key="step1" className="card" style={{ padding: '2.5rem', border: '1px solid #f3f4f6', borderRadius: '8px', backgroundColor: '#fff' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem 3rem' }}>
        {[
          { label: 'First Name', field: 'firstName', placeholder: 'Enter First Name' },
          { label: 'Last Name', field: 'lastName', placeholder: 'Enter Last Name' },
          { label: 'Username', field: 'username', placeholder: 'Enter Username' },
          { label: 'Mobile Number', field: 'mobile', placeholder: 'Enter Mobile Number' },
          { label: 'Email Address', field: 'email', placeholder: 'Enter Email Address' },
          { label: 'Admin Name', field: 'adminName', placeholder: 'Enter Admin Name' },
          { label: 'Address Line 1', field: 'addr1', placeholder: 'Enter Address Line 1' },
          { label: 'Address Line 2', field: 'addr2', placeholder: 'Enter Address Line 2' },
          { label: 'City', field: 'city', placeholder: 'Enter City' },
          { label: 'PIN', field: 'pin', placeholder: 'Enter PIN' },
        ].map(item => (
          <div className="form-group" key={item.field}>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: 500 }}>{item.label}</p>
            <input 
              type="text" 
              autoComplete="off"
              value={formData[item.field]}
              onChange={(e) => handleInputChange(e, item.field)}
              placeholder={item.placeholder} 
              style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '45px', fontSize: '0.9rem' }} 
            />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '2rem', marginTop: '3rem' }}>
        <button style={{ background: 'none', border: 'none', color: '#8b0000', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>Cancel</button>
        <button onClick={() => setStep(2)} style={{ backgroundColor: '#8b0000', color: '#fff', border: 'none', padding: '0.75rem 3rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer' }}>Next</button>
      </div>
    </div>
  );

  const FileInput = ({ label, placeholder }) => (
    <div className="form-group">
      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>{label}</p>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', left: '0.75rem', color: '#9ca3af' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
        </div>
        <input 
          readOnly
          placeholder={placeholder}
          style={{ width: '100%', padding: '0.75rem 2.5rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '45px', fontSize: '0.85rem', color: '#9ca3af', backgroundColor: '#fff' }}
        />
        <div style={{ position: 'absolute', right: '0.75rem', color: '#9ca3af', cursor: 'pointer' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div key="step2" className="card" style={{ padding: '2.5rem', border: '1px solid #f3f4f6', borderRadius: '8px', backgroundColor: '#fff' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 3rem' }}>
        {[
          { label: 'CEO Name', field: 'ceoName', placeholder: 'Enter CEO Name' },
          { label: 'Company Name', field: 'companyName', placeholder: 'Enter Company Name' },
          { label: 'PIN', field: 'corporatePin', placeholder: 'Enter PIN' },
          { label: 'Fax Number', field: 'fax', placeholder: 'Enter Fax Number' },
          { label: 'Admin Name', field: 'corporateAdminName', placeholder: 'Enter Admin Name' },
          { label: 'Admin Email', field: 'corporateAdminEmail', placeholder: 'Enter Admin Email' },
          { label: 'Admin Mobile Number', field: 'corporateAdminMobile', placeholder: 'Enter Admin Mobile Number' },
          { label: 'Business Address Line 1', field: 'busAddr1', placeholder: 'Enter Business Address Line 1' },
          { label: 'Business Address Line 2', field: 'busAddr2', placeholder: 'Enter Business Address Line 2' },
          { label: 'Country', field: 'country', placeholder: 'Enter Country' },
          { label: 'State', field: 'state', placeholder: 'Enter State' },
          { label: 'City', field: 'city2', placeholder: 'Enter City' },
          { label: 'PIN', field: 'pin2', placeholder: 'Enter PIN' },
          { label: 'Account Number', field: 'accountNo', placeholder: 'Enter Account Number' },
          { label: 'GST Number', field: 'gst', placeholder: 'Enter GST Number' },
          { label: 'Telephone Number', field: 'telephone', placeholder: 'Enter Telephone Number' },
          { label: 'Affiliation Fee', field: 'fee', placeholder: 'Enter Affiliation Fee' },
          { label: 'Entity ID (Referrer)', field: 'entityId', placeholder: 'Enter Entity ID (Referrer)' },
          { label: 'Number of Staff', field: 'staffCount', placeholder: 'Enter Number of Staff' },
        ].map(item => (
          <div className="form-group" key={item.field}>
            <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>{item.label}</p>
            <input 
              type="text" 
              autoComplete="off"
              value={formData[item.field]}
              onChange={(e) => handleInputChange(e, item.field)}
              placeholder={item.placeholder} 
              style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '42px', fontSize: '0.85rem' }} 
            />
          </div>
        ))}
        <div className="form-group"><p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>Agreement From Date</p><input type="date" value={formData.agreementFrom} onChange={(e) => handleInputChange(e, 'agreementFrom')} style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '42px', fontSize: '0.85rem' }} /></div>
        <div className="form-group"><p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>Agreement To Date</p><input type="date" value={formData.agreementTo} onChange={(e) => handleInputChange(e, 'agreementTo')} style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '42px', fontSize: '0.85rem' }} /></div>
        <div className="form-group"><p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>Entity PAN Card</p><input type="text" placeholder="Enter Entity PAN Card" value={formData.pan} onChange={(e) => handleInputChange(e, 'pan')} style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '42px', fontSize: '0.85rem' }} /></div>
        
        <div className="form-group"><p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>Upload Bank Resolution Date</p><input type="date" style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '42px', fontSize: '0.85rem' }} /></div>
        <div className="form-group"><p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>Upload Authorized Signatory KYC Date</p><input type="date" style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '42px', fontSize: '0.85rem' }} /></div>
        
        <FileInput label="Upload Bank Resolution" placeholder="Upload Bank Resolution (.pdf only)" />
        <FileInput label="Upload Authorized Signatory KYC" placeholder="Upload Authorized Signatory KYC (.pdf only)" />
        <FileInput label="Upload Certificate of Incorporation" placeholder="Upload Certificate of Incorporation" />
        <FileInput label="Upload First Page of Agreement" placeholder="Upload First Page of Agreement" />
        <FileInput label="Upload Last Page of Agreement" placeholder="Upload Last Page of Agreement" />
        <FileInput label="Upload Business Proposal" placeholder="Upload Business Proposal (.pdf only)" />
      </div>

      <div style={{ marginTop: '2.5rem', borderTop: '1px solid #f3f4f6', paddingTop: '2rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a', cursor: 'pointer', marginBottom: '2rem' }}>
          <input type="checkbox" defaultChecked style={{ width: '16px', height: '16px', accentColor: '#8b0000' }} />
          Same as Business Address
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 3rem' }}>
          {[
            { label: 'Incorporation Address Line 1', field: 'incAddr1', placeholder: 'Enter Incorporation Address Line 1' },
            { label: 'Incorporation Address Line 2', field: 'incAddr2', placeholder: 'Enter Incorporation Address Line 2' },
            { label: 'Country', field: 'incCountry', placeholder: 'Enter Country' },
            { label: 'State', field: 'incState', placeholder: 'Enter State' },
            { label: 'City', field: 'incCity', placeholder: 'Enter City' },
            { label: 'PIN', field: 'incPin', placeholder: 'Enter PIN' },
          ].map(item => (
            <div className="form-group" key={item.field}>
              <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>{item.label}</p>
              <input 
                type="text" 
                autoComplete="off"
                value={formData[item.field]}
                onChange={(e) => handleInputChange(e, item.field)}
                placeholder={item.placeholder} 
                style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #e5e7eb', borderRadius: '4px', height: '42px', fontSize: '0.85rem' }} 
              />
            </div>
          ))}
          <div className="form-group">
            <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 500 }}>Product Features</p>
            <CustomDropdown label="Select Product Features" options={['AEPS', 'DMT', 'BBPS', 'Micro ATM']} height="42px" />
          </div>
        </div>
      </div>

      <div style={{ marginTop: '3rem' }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
          <input type="checkbox" defaultChecked style={{ width: '16px', height: '16px', marginTop: '4px', accentColor: '#8b0000' }} />
          <span style={{ fontSize: '0.8rem', color: '#4b5563', lineHeight: 1.6 }}>
            By using our services, you confirm that you are at least 18 years old and legally capable of entering into agreements. You are responsible for securing your account details and for any activity under your account. Fees may apply to certain services, which will be disclosed at the time of use. Services are provided for personal, lawful purposes only. Your personal data will be handled in accordance with our Privacy Policy. We may update these terms from time to time, and your continued use of the services constitutes acceptance of any changes. We are not liable for any damages arising from the use of our services, except where required by law. We reserve the right to suspend or terminate your access if you violate these terms. These terms are governed by the laws of [Jurisdiction].
          </span>
        </label>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '2rem', marginTop: '3rem', alignItems: 'center' }}>
        <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#8b0000', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>Cancel</button>
        <button 
          onClick={() => {
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
              mainContent.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setModalState('confirm');
          }} 
          style={{ backgroundColor: '#8b0000', color: '#fff', border: 'none', padding: '0.75rem 3rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer' }}
        >
          Save
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ padding: '1.5rem 2.5rem' }} className="animate-fade-in">
      {modalState === 'confirm' && <ConfirmModal onConfirm={() => setModalState('success')} onCancel={() => setModalState('none')} />}
      {modalState === 'success' && <SuccessModal onClose={() => setModalState('none')} />}

      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <p className="page-breadcrumb">User Management / Create CBC User</p>
        <h2 className="page-title" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1a1a1a', marginTop: '0.4rem' }}>Create CBC User</h2>
      </div>

      {step === 1 ? renderStep1() : renderStep2()}
    </div>
  );
};

export default CreateUser;
