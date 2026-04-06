import React from 'react';

function Dashboard({ transactionData, riskData, onRestart }) {
  const isHigh = riskData.level === 'HIGH';
  const isMed = riskData.level === 'MEDIUM';
  const statusColors = isHigh ? 'var(--color-danger)' : (isMed ? 'var(--color-warning)' : 'var(--color-success)');
  const statusText = isHigh ? 'BLOCKED' : (isMed ? 'FLAGGED' : 'APPROVED');
  const formattedAmount = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(transactionData.amount);

  return (
    <div className="fade-in" style={{ padding: '40px 20px', margin: '0 auto', maxWidth: '1000px', position: 'relative', zIndex: 1 }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h2 className="text-gradient">Security Posture Dashboard</h2>
        <button className="btn-glow" onClick={onRestart} style={{ padding: '10px 20px', fontSize: '0.9rem' }}>New Scan</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* Main Status Panel */}
        <div className="glass-panel" style={{ padding: '30px', gridColumn: '1 / -1', borderLeft: '4px solid ' + statusColors, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Transaction Status</p>
            <h1 style={{ color: statusColors, fontSize: '3rem', margin: 0, textShadow: '0 0 20px ' + statusColors }}>{statusText}</h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: 'var(--text-muted)' }}>Risk Score</p>
            <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--text-main)' }}>{riskData.score} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ 100</span></h2>
          </div>
        </div>

        {/* Transaction Details */}
        <div className="glass-panel" style={{ padding: '30px' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--neon-cyan)' }}>Simulated Input</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <div><strong style={{ color: 'var(--text-main)' }}>Amount:</strong> {formattedAmount}</div>
            <div><strong style={{ color: 'var(--text-main)' }}>Time:</strong> {transactionData.time}</div>
            <div><strong style={{ color: 'var(--text-main)' }}>Location:</strong> {transactionData.location}</div>
            <div><strong style={{ color: 'var(--text-main)' }}>Device:</strong> {transactionData.device}</div>
            <div style={{ gridColumn: '1 / -1' }}><strong style={{ color: 'var(--text-main)' }}>Frequency:</strong> {transactionData.frequency}</div>
          </div>
        </div>

        {/* AI Explanations */}
        <div className="glass-panel" style={{ padding: '30px' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--neon-purple)' }}>AI Risk Factors</h3>
          <ul style={{ paddingLeft: '20px', color: 'var(--text-main)', fontSize: '0.95rem' }}>
            {riskData.explanation.map((exp, i) => (
              <li key={i} style={{ marginBottom: '10px' }}>{exp}</li>
            ))}
          </ul>
        </div>

        {/* Heatmap Visualization */}
        <div className="glass-panel" style={{ gridColumn: '1 / -1', padding: '30px' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--text-main)' }}>National Origin Threat Heatmap 📍</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 1fr)', gap: '4px', marginTop: '20px' }}>
            {Array.from({ length: 100 }).map((_, i) => {
              const col = i % 20;
              const row = Math.floor(i / 20);
              
              let level = 'LOW';
              const isHighZone = (col > 1 && col < 5 && row > 1) || (col > 12 && row < 3) || (col === 10 && row === 2);
              const isMedZone = (col > 6 && col < 11 && row >= 1) || (col > 0 && col < 6 && row === 1);
              
              if(isHighZone && Math.random() > 0.25) level = 'HIGH';
              else if(isMedZone && Math.random() > 0.35) level = 'MEDIUM';
              else if(Math.random() > 0.85) level = 'MEDIUM';

              const bg = level === 'HIGH' ? 'var(--color-danger)' : (level === 'MEDIUM' ? 'var(--color-warning)' : 'var(--neon-cyan)');
              const opacity = level === 'LOW' ? (0.1 + Math.random() * 0.2) : (0.6 + Math.random() * 0.4);

              return (
                <div key={i} style={{ 
                  aspectRatio: '1', 
                  background: bg, 
                  opacity: opacity,
                  borderRadius: '3px',
                  boxShadow: level === 'HIGH' ? '0 0 10px var(--color-danger)' : 'none',
                  animation: level === 'HIGH' ? 'pulse 2s infinite' : 'none',
                  transition: 'background 0.5s ease'
                }}></div>
              )
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            <span>North India</span>
            <span>Central & West</span>
            <span>South India</span>
          </div>
        </div>

      </div>
      
      {/* Decorative */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'linear-gradient(rgba(0, 243, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.02) 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: -1 }}></div>
    </div>
  )
}

export default Dashboard;
