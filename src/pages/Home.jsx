import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CloudRain, Sun, Thermometer, Droplets, ArrowRight, Camera, Mic, TrendingUp, AlertTriangle } from 'lucide-react';
import '../App.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="greeting">Good Morning, Ramesh</h1>
        <p className="subtitle">Here is your farm overview for today</p>
      </header>

      <section className="grid-cards">
        <div className="weather-card">
          <div className="weather-info">
            <p>Today's Weather</p>
            <h3>29°C</h3>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', color: '#A5D6A7' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Droplets size={16} /> 40% Rain</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Thermometer size={16} /> Humid</span>
            </div>
          </div>
          <CloudRain size={80} color="#AEEA00" strokeWidth={1.5} />
        </div>
        
        <div className="action-card" onClick={() => navigate('/scan')}>
          <div className="action-icon lime">
            <Camera size={24} />
          </div>
          <div className="action-content">
            <h3>Scan Crop</h3>
            <p>Detect diseases instantly</p>
          </div>
        </div>

        <div className="action-card" onClick={() => navigate('/chat')}>
          <div className="action-icon green">
            <Mic size={24} />
          </div>
          <div className="action-content">
            <h3>Ask AI</h3>
            <p>Voice assistant for farming</p>
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <section style={{ flex: '1', minWidth: '300px' }}>
          <h2 className="section-title">Recent Alerts & Tasks</h2>
          <div className="alerts-list">
            <div className="alert-item priority-high">
              <AlertTriangle color="var(--color-alert-red)" size={24} />
              <div>
                <h4 style={{ fontWeight: '600', color: 'var(--color-text-dark)' }}>Apply Fertilizer to Rice</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>High Priority • Optimal window ends in 2 days</p>
              </div>
            </div>
            <div className="alert-item priority-medium">
              <CloudRain color="#FFC107" size={24} />
              <div>
                <h4 style={{ fontWeight: '600', color: 'var(--color-text-dark)' }}>Heavy rain expected</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Alert • Tomorrow evening</p>
              </div>
            </div>
          </div>
        </section>

        <section style={{ flex: '1', minWidth: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 className="section-title" style={{ margin: 0 }}>Market Trends</h2>
            <button style={{ color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', gap: '4px', background: 'transparent', fontWeight: 'bold' }}>
              Details <ArrowRight size={16} />
            </button>
          </div>
          <div style={{ background: 'var(--color-bg-white)', borderRadius: 'var(--radius-md)', padding: '1rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
              <div>
                <h4 style={{ fontWeight: '600' }}>Basmati Rice</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>MSP per Quintal</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>₹3,200</p>
                <p style={{ color: '#4CAF50', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '2px', justifyContent: 'flex-end' }}><TrendingUp size={14} /> +2.4%</p>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1rem' }}>
              <div>
                <h4 style={{ fontWeight: '600' }}>Wheat</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>MSP per Quintal</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>₹2,275</p>
                <p style={{ color: '#FF5252', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '2px', justifyContent: 'flex-end' }}><TrendingUp size={14} style={{ transform: 'rotate(180deg)' }} /> -0.8%</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
