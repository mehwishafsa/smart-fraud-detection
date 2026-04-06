import React from 'react';

function Landing({ onStart }) {
  return (
    <div className="landing-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', position: 'relative', zIndex: 1, padding: '20px' }}>
      <div className="fade-in glass-panel" style={{ padding: '60px 40px', maxWidth: '800px', textAlign: 'center', animationDelay: '0.2s', width: '100%', position: 'relative', overflow: 'hidden' }}>
        
        {/* Decorative corner glows */}
        <div style={{ position: 'absolute', top: '-50px', left: '-50px', width: '100px', height: '100px', background: 'var(--neon-cyan)', filter: 'blur(50px)', opacity: 0.3 }}></div>
        <div style={{ position: 'absolute', bottom: '-50px', right: '-50px', width: '100px', height: '100px', background: 'var(--neon-purple)', filter: 'blur(50px)', opacity: 0.3 }}></div>

        <div style={{ display: 'inline-block', padding: '10px 20px', borderRadius: '30px', background: 'rgba(0, 243, 255, 0.1)', border: '1px solid rgba(0, 243, 255, 0.3)', color: 'var(--neon-cyan)', marginBottom: '30px', fontSize: '0.9rem', letterSpacing: '2px', fontWeight: '500', textTransform: 'uppercase' }}>
          Secure • Intelligent • Fast
        </div>
        <h1 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '10px', lineHeight: '1.2' }}>
          Sentinel-AI
        </h1>
        <h2 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', color: 'var(--text-main)', marginBottom: '30px', fontWeight: '400', letterSpacing: '1px' }}>
          Next-Gen Fraud Detection
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '50px', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 50px auto', lineHeight: '1.6' }}>
          Protecting digital payments with advanced behavioral analytics and multi-layer risk verification in real-time.
        </p>
        
        <button 
          className="btn-glow" 
          onClick={onStart}
          style={{ fontSize: '1.1rem', padding: '16px 40px', display: 'flex', alignItems: 'center', gap: '15px', margin: '0 auto', background: 'rgba(0, 243, 255, 0.1)' }}
        >
          <span style={{ position: 'relative', zIndex: 1, letterSpacing: '1px' }}>Initialize Logic</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'relative', zIndex: 1 }}>
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
      
      {/* Background radial blurs */}
      <div style={{ position: 'absolute', top: '10%', left: '10%', width: '30vw', height: '30vw', background: 'rgba(0, 243, 255, 0.03)', filter: 'blur(100px)', zIndex: 0, borderRadius: '50%' }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '30vw', height: '30vw', background: 'rgba(188, 19, 254, 0.03)', filter: 'blur(100px)', zIndex: 0, borderRadius: '50%' }}></div>
      
      {/* Decorative Grid */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'linear-gradient(rgba(0, 243, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.02) 1px, transparent 1px)', backgroundSize: '40px 40px', zIndex: 0, pointerEvents: 'none' }}></div>
    </div>
  )
}

export default Landing;
