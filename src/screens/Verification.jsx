import React, { useState } from 'react';

function Verification({ riskData, onComplete }) {
  // If Medium -> Only OTP, if High -> OTP + PIN
  const [step, setStep] = useState('OTP'); // OTP or PIN or VERIFYING
  const [inputValue, setInputValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const isHighRisk = riskData.level === 'HIGH';

  const handleVerify = (e) => {
    e.preventDefault();
    if(inputValue.length < 4) {
      setErrorMsg("Please enter a valid code.");
      return;
    }
    
    setErrorMsg('');
    if(step === 'OTP') {
      if(isHighRisk) {
        setStep('PIN');
        setInputValue('');
      } else {
        triggerVerification('APPROVED');
      }
    } else if(step === 'PIN') {
      triggerVerification('APPROVED'); // Or we could simulate failure, but approved is fine. Let dashboard show the flag
    }
  };

  const triggerVerification = (status) => {
    setStep('VERIFYING');
    setTimeout(() => {
      onComplete(status);
    }, 1500);
  };

  if (step === 'VERIFYING') {
    return (
      <div className="fade-in glass-panel" style={{ padding: '60px', margin: '150px auto', maxWidth: '500px', textAlign: 'center' }}>
        <h2 className="text-gradient pulse" style={{ marginBottom: '20px' }}>Authenticating...</h2>
        <div style={{ width: '40px', height: '40px', border: '3px solid transparent', borderTopColor: 'var(--neon-cyan)', borderRightColor: 'var(--neon-cyan)', borderRadius: '50%', margin: '0 auto', animation: 'spin 1s linear infinite' }}></div>
      </div>
    )
  }

  return (
    <div className="fade-in glass-panel" style={{ padding: '40px', margin: '80px auto', maxWidth: '500px', textAlign: 'center', borderTop: '3px solid ' + (isHighRisk ? 'var(--color-danger)' : 'var(--color-warning)') }}>
      
      <div style={{ marginBottom: '30px' }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={isHighRisk ? "var(--color-danger)" : "var(--color-warning)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      </div>

      <h2 style={{ color: 'var(--text-main)', marginBottom: '10px' }}>Security Intervention</h2>
      <p style={{ color: isHighRisk ? 'var(--color-danger)' : 'var(--color-warning)', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '20px' }}>
        {isHighRisk ? "EXTREME RISK DETECTED" : "ELEVATED RISK DETECTED"}
      </p>

      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', marginBottom: '30px', textAlign: 'left', borderLeft: '2px solid ' + (isHighRisk ? 'var(--color-danger)' : 'var(--color-warning)') }}>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Flagged Reason(s):</p>
        <ul style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '5px' }}>
          {riskData.explanation.map((reason, i) => (
            <li key={i}>{reason}</li>
          ))}
        </ul>
      </div>

      <h3 style={{ marginBottom: '20px' }}>
        {step === 'OTP' ? "Enter 6-Digit SMS OTP" : "Enter Secure Security PIN"}
      </h3>
      
      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        {step === 'OTP' ? "A code has been sent to your registered mobile device." : "Please enter your 4 or 6 digit secure PIN for secondary verification."}
      </p>

      <form onSubmit={handleVerify}>
        <input 
          type="password" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="cyber-input"
          placeholder={step === 'OTP' ? "• • • • • •" : "• • • •"}
          style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '8px', marginBottom: '20px' }}
          maxLength={6}
          autoFocus
        />
        {errorMsg && <p style={{ color: 'var(--color-danger)', fontSize: '0.8rem', marginBottom: '20px' }}>{errorMsg}</p>}
        
        <button type="submit" className="btn-glow" style={{ width: '100%', borderColor: isHighRisk ? 'var(--color-danger)' : 'var(--neon-cyan)', color: isHighRisk ? 'var(--color-danger)' : 'var(--neon-cyan)', boxShadow: isHighRisk ? '0 0 10px rgba(255, 0, 60, 0.2)' : '' }}>
          {step === 'OTP' && isHighRisk ? "Next: Step 2" : "Verify Identity"}
        </button>
      </form>
    </div>
  )
}

export default Verification;
