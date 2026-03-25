import React, { useState } from 'react';
import { Mic, Send, Volume2, Globe } from 'lucide-react';
import '../App.css';

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Namaste Ramesh! How can AgriGrow AI help you with your farm today?",
      options: ['Fertilizer Schedule', 'Weather Update', 'Check Crop Price']
    },
    {
      id: 2,
      sender: 'user',
      text: "What type of fertilizer should I use for my rice crop this season?"
    },
    {
      id: 3,
      sender: 'ai',
      text: `For your Basmati rice crop in the current season (Kharif), here is the recommended schedule per acre:
      
• **Nitrogen (Urea)**: 40-50 kg. Apply in three splits: basal, tillering, and panicle initiation.
• **Phosphorus (DAP/SSP)**: 20-25 kg. Apply as basal dose before transplanting.
• **Potassium (MOP)**: 20 kg. Apply half as basal and half at panicle initiation.
• **Zinc Sulphate**: 10 kg applied as basal if the soil is deficient.

Would you like to buy these from a local dealer?`
    }
  ]);

  const [input, setInput] = useState('');

  const sendMsg = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    setMessages([...messages, { id: Date.now(), sender: 'user', text: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'ai',
        text: "I am analyzing your request based on current agricultural data. One moment please..."
      }]);
    }, 1000);
  };

  return (
    <div className="page-container" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="greeting">AgriGrow AI Assistant</h1>
          <p className="subtitle">Voice-first expert advice</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-bg-white)', padding: '0.5rem 1rem', borderRadius: '2rem', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)', fontWeight: 'bold' }}>
          <Globe size={18} /> English
        </button>
      </header>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.sender}`} style={{ position: 'relative' }}>
              <div style={{ whiteSpace: 'pre-wrap' }} dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
              
              {msg.sender === 'ai' && (
                <button style={{ position: 'absolute', top: '8px', right: '-40px', background: 'var(--color-bg-white)', border: '1px solid var(--color-border)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--color-primary-dark)', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}>
                  <Volume2 size={16} />
                </button>
              )}

              {msg.options && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                  {msg.options.map((opt, i) => (
                    <button key={i} style={{ background: 'var(--color-bg-cream)', border: '1px solid var(--color-border)', padding: '0.5rem 1rem', borderRadius: '1rem', fontSize: '0.9rem', color: 'var(--color-primary-dark)', fontWeight: '600', cursor: 'pointer' }}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <form className="chat-input-area" onSubmit={sendMsg}>
          <button type="button" className="chat-mic-btn" aria-label="Voice Input">
            <Mic size={24} />
          </button>
          
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Type your question or use voice..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          
          <button type="submit" className="chat-send-btn" aria-label="Send">
            <Send size={20} style={{ marginLeft: '4px' }} />
          </button>
        </form>
      </div>
    </div>
  );
}
