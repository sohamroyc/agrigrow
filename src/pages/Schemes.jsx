import React, { useState } from 'react';
import { Search, ChevronDown, CheckCircle, FileText, IndianRupee } from 'lucide-react';
import '../App.css';

export default function Schemes() {
  const [expanded, setExpanded] = useState(null);

  const toggle = (id) => {
    if (expanded === id) setExpanded(null);
    else setExpanded(id);
  };

  return (
    <div className="page-container">
      <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="greeting">Government Schemes</h1>
          <p className="subtitle">Discover eligible financial support and insurance</p>
        </div>
      </header>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ position: 'relative', marginBottom: '2rem' }}>
          <Search size={20} color="var(--color-text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            placeholder="Search for PM-KISAN, crop insurance, subsidies..." 
            style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '2rem', border: '1px solid var(--color-border)', outline: 'none', fontSize: '1.1rem', boxShadow: 'var(--shadow-sm)' }}
          />
        </div>

        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          
          {/* Scheme Card 1 */}
          <div style={{ background: 'var(--color-bg-white)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', boxShadow: 'var(--shadow-md)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: '#FFF3E0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E65100', flexShrink: 0 }}>
                <IndianRupee size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>PM-KISAN Samman Nidhi</h3>
                <span style={{ display: 'inline-block', background: '#E8F5E9', color: '#2E7D32', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', marginTop: '4px' }}>Eligible</span>
              </div>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              Income support of ₹6,000/- per year in three equal installments to all land holding farmer families.
            </p>
            
            <button 
              onClick={() => toggle(1)} 
              style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary-dark)', fontWeight: 'bold', width: '100%', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1rem', paddingBottom: expanded === 1 ? '1rem' : '0' }}
            >
              {expanded === 1 ? 'Hide Details' : 'View Requirements'}
              <ChevronDown style={{ transform: expanded === 1 ? 'rotate(180deg)' : 'rotate(0)' }} transition="0.2s" />
            </button>

            {expanded === 1 && (
              <div style={{ background: 'var(--color-bg-cream)', padding: '1rem', borderRadius: 'var(--radius-md)', animation: 'fadeIn 0.2s ease-out' }}>
                <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileText size={16} /> Required Documents
                </h4>
                <ul style={{ listStyleType: 'none', paddingLeft: '24px', position: 'relative' }}>
                  <li style={{ marginBottom: '8px', position: 'relative' }}><CheckCircle color="var(--color-accent-lime)" size={16} style={{ position: 'absolute', left: '-24px', top: '2px' }} /> Aadhaar Card</li>
                  <li style={{ marginBottom: '8px', position: 'relative' }}><CheckCircle color="var(--color-accent-lime)" size={16} style={{ position: 'absolute', left: '-24px', top: '2px' }} /> Land Ownership Papers</li>
                  <li style={{ marginBottom: '8px', position: 'relative' }}><CheckCircle color="var(--color-accent-lime)" size={16} style={{ position: 'absolute', left: '-24px', top: '2px' }} /> Active Bank Account details</li>
                </ul>
                <button style={{ width: '100%', padding: '1rem', background: 'var(--color-accent-lime)', color: 'var(--color-primary-dark)', border: 'none', borderRadius: '2rem', marginTop: '1rem', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 4px 6px rgba(174, 234, 0, 0.3)' }}>
                  Apply Now
                </button>
              </div>
            )}
          </div>

          {/* Scheme Card 2 */}
          <div style={{ background: 'var(--color-bg-white)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', boxShadow: 'var(--shadow-md)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: '#E3F2FD', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1565C0', flexShrink: 0 }}>
                <IndianRupee size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>PM Fasal Bima Yojana</h3>
                <span style={{ display: 'inline-block', background: '#FFF3E0', color: '#E65100', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', marginTop: '4px' }}>Review Needed</span>
              </div>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              Comprehensive crop insurance scheme protecting farmers against unforeseen events. Low premium rates.
            </p>
            
            <button 
              onClick={() => toggle(2)} 
              style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary-dark)', fontWeight: 'bold', width: '100%', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}
            >
              {expanded === 2 ? 'Hide Details' : 'View Requirements'}
              <ChevronDown style={{ transform: expanded === 2 ? 'rotate(180deg)' : 'rotate(0)' }} transition="0.2s" />
            </button>

            {expanded === 2 && (
              <div style={{ background: 'var(--color-bg-cream)', padding: '1rem', borderRadius: 'var(--radius-md)', animation: 'fadeIn 0.2s ease-out', marginTop: '1rem' }}>
                <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileText size={16} /> Required Documents
                </h4>
                <ul style={{ listStyleType: 'none', paddingLeft: '24px', position: 'relative' }}>
                  <li style={{ marginBottom: '8px', position: 'relative' }}><CheckCircle color="var(--color-accent-lime)" size={16} style={{ position: 'absolute', left: '-24px', top: '2px' }} /> Aadhaar Card</li>
                  <li style={{ marginBottom: '8px', position: 'relative' }}><CheckCircle color="var(--color-accent-lime)" size={16} style={{ position: 'absolute', left: '-24px', top: '2px' }} /> Land Possession Certificate (LPC)</li>
                  <li style={{ marginBottom: '8px', position: 'relative' }}><CheckCircle color="var(--color-accent-lime)" size={16} style={{ position: 'absolute', left: '-24px', top: '2px' }} /> Crop Sowing Certificate</li>
                </ul>
                <button style={{ width: '100%', padding: '1rem', background: 'var(--color-accent-lime)', color: 'var(--color-primary-dark)', border: 'none', borderRadius: '2rem', marginTop: '1rem', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 4px 6px rgba(174, 234, 0, 0.3)' }}>
                  Apply Now
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
