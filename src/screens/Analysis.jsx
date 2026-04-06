import React, { useEffect, useState } from 'react';

function Analysis({ transactionData, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('Initializing AI Core...');

  useEffect(() => {
    // Voice Assistant Start
    const startMsg = new SpeechSynthesisUtterance("Scanning behavioral metrics and transaction origin...");
    startMsg.rate = 1.1;
    startMsg.pitch = 0.9;
    window.speechSynthesis.speak(startMsg);

    // Simulated risk calculation logic
    const calculateRisk = () => {
      let score = 5; // Base score
      let reasons = [];

      const amount = Number(transactionData.amount);
      if (amount > 100000) { score += 40; reasons.push("Unusually high amount 💰⚠️"); }
      else if (amount >= 50000) { score += 20; reasons.push("High transaction amount 💰"); }
      else if (amount >= 10000) { score += 10; reasons.push("Moderate transaction amount"); }

      // Time risk
      const hr = parseInt(transactionData.time.split(':')[0]);
      if (hr >= 0 && hr <= 5) { score += 20; reasons.push("Late night transaction ⚠️"); }

      // Location risk
      const location = transactionData.location;
      const metros = ['Mumbai', 'Delhi', 'Bangalore'];
      if (location.includes("Unknown")) { score += 30; reasons.push("Unknown/Suspicious location 📍⚠️"); }
      else if (!metros.includes(location)) { score += 10; reasons.push("Non-metro regional origin 📍"); }

      // Device risk
      if (transactionData.device.includes("Unknown")) { score += 25; reasons.push("Unrecognized device signature ⚠️"); }
      else if (transactionData.device.includes("New")) { score += 15; reasons.push("New device used"); }

      // Frequency
      if (transactionData.frequency.includes("Unusual")) { score += 35; reasons.push("High burst of recent transactions"); }
      else if (transactionData.frequency.includes("High")) { score += 15; reasons.push("Higher than normal velocity"); }

      // Cap at 100
      score = Math.min(100, score);
      
      let level = 'LOW';
      if (score > 70) level = 'HIGH';
      else if (score > 30) level = 'MEDIUM';

      if(reasons.length === 0) reasons.push("Normal transaction pattern matched.");

      return { score, level, explanation: reasons };
    };

    // Animation phases
    const steps = [
      { text: "Scanning Behavioral Metrics...", delay: 800, prog: 25 },
      { text: "Cross-referencing Global Blacklists...", delay: 1800, prog: 50 },
      { text: "Analyzing Device Fingerprints...", delay: 2800, prog: 75 },
      { text: "Finalizing Risk Score...", delay: 3800, prog: 100 }
    ];

    steps.forEach(step => {
      setTimeout(() => {
        setCurrentStep(step.text);
        setProgress(step.prog);
      }, step.delay);
    });

    const completionTimer = setTimeout(() => {
      const riskResult = calculateRisk();

      // Voice Assistant End
      const endMsg = new SpeechSynthesisUtterance(
        riskResult.level === 'HIGH' ? "Warning. Transaction looks suspicious. Intervention required." 
        : riskResult.level === 'MEDIUM' ? "Elevated risk detected. Secondary verification required." 
        : "Transaction verified successfully."
      );
      endMsg.rate = 1.1;
      endMsg.pitch = 0.9;
      window.speechSynthesis.speak(endMsg);

      onComplete(riskResult);
    }, 4500);

    return () => {
      clearTimeout(completionTimer);
      window.speechSynthesis.cancel();
    };
  }, [transactionData, onComplete]);

  return (
    <div className="fade-in glass-panel" style={{ padding: '60px', margin: '150px auto', maxWidth: '600px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      
      {/* Scanning effect background */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', background: 'var(--neon-cyan)', boxShadow: '0 0 20px var(--neon-cyan)', animation: 'scan 2s linear infinite' }}></div>
      <style>{`
        @keyframes scan {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <svg style={{ animation: 'spin 4s linear infinite', marginBottom: '30px' }} width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--neon-purple)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          <path d="M2 12h20"></path>
        </svg>
        <style>{`
          @keyframes spin { 100% { transform: rotate(360deg); } }
        `}</style>
        
        <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '20px' }}>AI Detection Engine Active</h2>
        
        <div style={{ background: 'rgba(0,0,0,0.5)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(0, 243, 255, 0.2)', marginBottom: '30px' }}>
          <p style={{ color: 'var(--neon-cyan)', fontFamily: 'var(--font-heading)', letterSpacing: '1px' }}>{currentStep}</p>
        </div>

        {/* Progress Bar */}
        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: progress + '%', height: '100%', background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-purple))', transition: 'width 0.5s ease', boxShadow: '0 0 10px var(--neon-cyan)' }}></div>
        </div>
        <p style={{ marginTop: '10px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>{progress}% Complete</p>
      </div>
    </div>
  );
}

export default Analysis;
