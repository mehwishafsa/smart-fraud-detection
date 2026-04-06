import React, { useState } from 'react';

function TransactionInput({ onSubmit }) {
  const [formData, setFormData] = useState({
    amount: '',
    time: '14:30',
    location: 'Hyderabad',
    device: 'Mobile',
    frequency: 'Normal'
  });

  const handleDemo = (type) => {
    if(type === 'normal') {
      setFormData({ amount: '500', time: '14:30', location: 'Hyderabad', device: 'Mobile', frequency: 'Normal' });
    } else if(type === 'suspicious') {
      setFormData({ amount: '120000', time: '03:15', location: 'Unknown', device: 'Unknown Desktop', frequency: 'Unusual' });
    } else if(type === 'medium') {
      setFormData({ amount: '60000', time: '20:00', location: 'Pune', device: 'Laptop', frequency: 'High' });
    }
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!formData.amount) return;
    onSubmit(formData);
  };

  return (
    <div className="fade-in" style={{ minHeight: '100vh', padding: '40px 20px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', zIndex: 1 }}>
      
      <div className="glass-panel" style={{ width: '100%', maxWidth: '800px', padding: '40px', position: 'relative' }}>
        
        {/* Header section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '20px' }}>
          <div>
            <h2 className="text-gradient" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Transaction Parameters</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Configure the inputs to simulate the AI risk engine.</p>
          </div>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0, 243, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0, 243, 255, 0.2)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
              <line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          
          <div style={{ gridColumn: '1 / -1', marginBottom: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', marginRight: '10px' }}>⚡ Demo Presets:</span>
            <button type="button" onClick={() => handleDemo('normal')} className="btn-glow" style={{ fontSize: '0.8rem', padding: '6px 14px', background: 'rgba(0, 243, 255, 0.1)' }}>Normal Transaction (India)</button>
            <button type="button" onClick={() => handleDemo('medium')} className="btn-glow" style={{ fontSize: '0.8rem', padding: '6px 14px', borderColor: 'var(--color-warning)', color: 'var(--color-warning)', background: 'rgba(255, 170, 0, 0.1)' }}>Medium Risk Case</button>
            <button type="button" onClick={() => handleDemo('suspicious')} className="btn-glow" style={{ fontSize: '0.8rem', padding: '6px 14px', borderColor: 'var(--color-danger)', color: 'var(--color-danger)', background: 'rgba(255, 0, 60, 0.1)' }}>Suspicious Transaction</button>
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label className="cyber-label">Transaction Amount (INR) 💰</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--neon-cyan)', fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>₹</span>
              <input 
                type="number" 
                name="amount" 
                value={formData.amount} 
                onChange={handleChange} 
                className="cyber-input" 
                placeholder="e.g. 50000"
                style={{ paddingLeft: '40px', fontSize: '1.2rem', height: '56px' }}
                required
              />
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>Amounts exceed ₹1,00,000 may elevate risk score.</p>
          </div>

          <div>
            <label className="cyber-label">Local Time</label>
            <input 
              type="time" 
              name="time" 
              value={formData.time} 
              onChange={handleChange} 
              className="cyber-input" 
            />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>Late night transactions increase risk.</p>
          </div>

          <div>
            <label className="cyber-label">Location (IP / GPS) 📍</label>
            <div style={{ position: 'relative' }}>
              <select name="location" value={formData.location} onChange={handleChange} className="cyber-input" style={{ appearance: 'none' }}>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
                <option value="Pune">Pune</option>
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Unknown">Unknown / Suspicious Location</option>
              </select>
              <svg style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>
          </div>

          <div>
            <label className="cyber-label">Device Type</label>
            <div style={{ position: 'relative' }}>
              <select name="device" value={formData.device} onChange={handleChange} className="cyber-input" style={{ appearance: 'none' }}>
                <option value="Mobile">Trusted Mobile Device</option>
                <option value="Laptop">Trusted Laptop</option>
                <option value="New Mobile">New Mobile Device</option>
                <option value="Unknown Desktop">Unknown Desktop Header</option>
              </select>
              <svg style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>
          </div>

          <div>
            <label className="cyber-label">Velocity / Frequency</label>
            <div style={{ position: 'relative' }}>
              <select name="frequency" value={formData.frequency} onChange={handleChange} className="cyber-input" style={{ appearance: 'none' }}>
                <option value="Normal">Normal (1-2 per day)</option>
                <option value="High">High (5+ per day)</option>
                <option value="Unusual">Burst Pattern (10+ in 1hr)</option>
              </select>
              <svg style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>
          </div>

          <div style={{ gridColumn: '1 / -1', marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-success)', boxShadow: '0 0 5px var(--color-success)' }}></div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AI Model Online v2.4.1</span>
            </div>
            <button type="submit" className="btn-glow" style={{ fontSize: '1.1rem', minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              Run Analysis 
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
          
        </form>
      </div>
      
      {/* Decorative background grid */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'linear-gradient(rgba(0, 243, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.02) 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: 0, pointerEvents: 'none' }}></div>
    </div>
  )
}

export default TransactionInput;
