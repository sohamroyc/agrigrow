import React, { useState } from 'react';
import { Camera, Image as ImageIcon, AlertCircle, Shield, Droplets } from 'lucide-react';
import '../App.css';

export default function Scan() {
  const [scanned, setScanned] = useState(false);

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="greeting">Crop Disease Scan</h1>
        <p className="subtitle">Take a photo or upload an image of the affected plant</p>
      </header>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <section style={{ flex: '1.5', minWidth: '300px' }}>
          <div 
            style={{ 
              background: '#E0F2F1', 
              height: '400px', 
              borderRadius: 'var(--radius-lg)', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              border: '2px dashed #004D40',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden'
            }}
            onClick={() => setScanned(true)}
          >
            {scanned ? (
              <img src="https://images.unsplash.com/photo-1616058055620-8041a7df75b5?auto=format&fit=crop&w=800&q=80" alt="Rice Plant" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <>
                <Camera size={64} color="var(--color-primary-dark)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ color: 'var(--color-primary-dark)', fontWeight: '600', fontSize: '1.25rem' }}>Tap to Scan Area</h3>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button style={{ background: 'var(--color-bg-white)', padding: '0.75rem 1.5rem', borderRadius: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                    <Camera size={18} /> Open Camera
                  </button>
                  <button style={{ background: 'var(--color-bg-white)', padding: '0.75rem 1.5rem', borderRadius: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                    <ImageIcon size={18} /> Gallery
                  </button>
                </div>
              </>
            )}
            {scanned && (
              <div className="glass-panel" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--color-primary-dark)', fontSize: '1.1rem' }}>Scan Complete</span>
                <button onClick={(e) => { e.stopPropagation(); setScanned(false); }} style={{ background: 'transparent', color: '#B71C1C', fontWeight: 'bold' }}>Clear</button>
              </div>
            )}
          </div>
        </section>

        {scanned && (
          <section style={{ flex: '1', minWidth: '300px', animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '1.5rem', boxShadow: 'var(--shadow-md)', borderTop: '6px solid var(--color-alert-red)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <AlertCircle color="var(--color-alert-red)" size={28} />
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-alert-red)' }}>Potential Issue Found</h2>
              </div>
              
              <h3 style={{ fontSize: '2rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: 'var(--color-primary-dark)' }}>Rice Blast</h3>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Fungal disease affecting rice leaves, nodes, and panicles. Prompt action is required.</p>

              <h4 style={{ fontWeight: '700', color: 'var(--color-primary-dark)', marginBottom: '0.75rem', fontSize: '1.1rem' }}>Recommendations</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: '#E8F5E9', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Shield color="#2E7D32" style={{ flexShrink: 0 }} />
                  <div>
                    <h5 style={{ fontWeight: '700', color: '#2E7D32', marginBottom: '0.25rem' }}>CHEMICAL ACTION</h5>
                    <p style={{ fontSize: '0.9rem', color: '#1B5E20' }}>Apply Tricyclazole 75% WP @ 120g/acre immediately.</p>
                  </div>
                </div>

                <div style={{ background: '#E3F2FD', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Droplets color="#1565C0" style={{ flexShrink: 0 }} />
                  <div>
                    <h5 style={{ fontWeight: '700', color: '#1565C0', marginBottom: '0.25rem' }}>WATER CONTROL</h5>
                    <p style={{ fontSize: '0.9rem', color: '#0D47A1' }}>Drain the field to reduce humidity, then irrigate lightly after two days.</p>
                  </div>
                </div>
              </div>
              
              <button style={{ width: '100%', padding: '1rem', background: 'var(--color-primary-dark)', color: 'white', border: 'none', borderRadius: '2rem', marginTop: '2rem', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer' }}>
                Find Nearby Dealer
              </button>
            </div>
          </section>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}
