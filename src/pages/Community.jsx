import React from 'react';
import { Share2, ThumbsUp, MessageCircle, Bot } from 'lucide-react';
import '../App.css';

export default function Community() {
  return (
    <div className="page-container">
      <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="greeting">Farmer Hub</h1>
          <p className="subtitle">Connect and grow with your community</p>
        </div>
        <button style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '2rem', fontWeight: 'bold' }}>
          New Post
        </button>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Post 1 */}
        <div style={{ background: 'var(--color-bg-white)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <img src="https://i.pravatar.cc/150?img=11" alt="Suresh" style={{ width: '48px', height: '48px', borderRadius: '50%' }} />
            <div>
              <h3 style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Suresh Patil</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Wheat Farmer • 2h ago</p>
            </div>
          </div>
          
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Is this wheat rust? Seeing orange spots on the lower leaves of my crop. Should I spray Mancozeb?</p>
          
          <img src="https://images.unsplash.com/photo-1598132915720-3376e3cc7fa7?auto=format&fit=crop&w=800&q=80" alt="Wheat field" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }} />

          {/* AI Insight Reply */}
          <div style={{ background: '#F0FDF4', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', borderTop: '4px solid var(--color-accent-lime)', marginBottom: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-primary-dark)', color: 'var(--color-accent-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Bot size={24} />
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                AgriGrow AI Insight
                <span style={{ fontSize: '0.75rem', background: 'var(--color-accent-lime)', color: 'var(--color-primary-dark)', padding: '2px 8px', borderRadius: '1rem', fontWeight: 'bold' }}>Verified</span>
              </h4>
              <p style={{ fontSize: '0.95rem', alignSelf: 'start', marginTop: '0.5rem', lineHeight: '1.5' }}>
                Based on the image analysis, confident diagnosis is <strong>Leaf Rust (Puccinia triticina)</strong>. 
                <br /><br />
                <strong>Recommendation:</strong> Yes, a foliar spray of Mancozeb 75 WP @ 2.5 g/liter of water is effective. Apply immediately to prevent spreading to the upper leaves. Keep the field well-drained.
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '1rem' }}>
            <button style={{ background: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: 'inherit' }}>
              <ThumbsUp size={20} /> 42
            </button>
            <button style={{ background: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: 'inherit' }}>
              <MessageCircle size={20} /> 15 Comments
            </button>
            <button style={{ background: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: 'inherit', marginLeft: 'auto' }}>
              <Share2 size={20} /> Share
            </button>
          </div>
        </div>

        {/* Post 2 */}
        <div style={{ background: 'var(--color-bg-white)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <img src="https://i.pravatar.cc/150?img=12" alt="Amit" style={{ width: '48px', height: '48px', borderRadius: '50%' }} />
            <div>
              <h3 style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Amit Kumar</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Sugarcane Grower • 5h ago</p>
            </div>
          </div>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            The new PM-KISAN installment just dropped in my account today. Anyone else confirm receipt?
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <button style={{ background: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: 'inherit' }}>
              <ThumbsUp size={20} /> 120
            </button>
            <button style={{ background: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: 'inherit' }}>
              <MessageCircle size={20} /> 45 Comments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
