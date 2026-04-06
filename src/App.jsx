import { useState, useEffect } from 'react'

import Landing from './screens/Landing.jsx'
import TransactionInput from './screens/TransactionInput.jsx'
import Analysis from './screens/Analysis.jsx'
import Verification from './screens/Verification.jsx'
import Dashboard from './screens/Dashboard.jsx'

function App() {
  const [currentScreen, setCurrentScreen] = useState('LANDING');
  const [transactionData, setTransactionData] = useState(null);
  const [riskData, setRiskData] = useState(null);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    let timeoutId;
    
    const alertMessages = [
      "SecNet: Unauthorized access attempt blocked from IP: 192.168.4.1",
      "AI Node 4: Anomaly detected in user origin",
      "SysAdmin: Server firewall updated successfully",
      "National Threat Warning: Suspicious proxy nodes established near Delhi",
      "SecNet: Deep scan initialized on suspicious payload from untrusted IP",
      "System: Database sync complete for NPCI server nodes",
      "Warning: Distributed attack mitigated in Mumbai Data Center"
    ];

    const generateAlert = () => {
      const msg = alertMessages[Math.floor(Math.random() * alertMessages.length)];
      const id = Date.now();
      setAlerts(prev => [...prev.slice(-3), { id, msg }]); // Keep last 4 alerts
      
      // Auto-remove after 6 seconds
      setTimeout(() => {
        setAlerts(prev => prev.filter(a => a.id !== id));
      }, 6000);
      
      const nextDelay = 4000 + Math.random() * 5000;
      timeoutId = setTimeout(generateAlert, nextDelay);
    };

    timeoutId = setTimeout(generateAlert, 2000);
    return () => clearTimeout(timeoutId);
  }, []);

  const renderScreen = () => {
    switch(currentScreen) {
      case 'LANDING':
        return <Landing onStart={() => setCurrentScreen('INPUT')} />;
      case 'INPUT':
        return <TransactionInput 
                  onSubmit={(data) => {
                    setTransactionData(data);
                    setCurrentScreen('ANALYSIS');
                  }} 
               />;
      case 'ANALYSIS':
        return <Analysis 
                  transactionData={transactionData}
                  onComplete={(result) => {
                    setRiskData(result);
                    if(result.level === 'LOW') {
                      setCurrentScreen('DASHBOARD');
                    } else {
                      setCurrentScreen('VERIFICATION');
                    }
                  }} 
               />;
      case 'VERIFICATION':
        return <Verification 
                  riskData={riskData}
                  onComplete={(status) => {
                     setRiskData(prev => ({...prev, finalStatus: status}));
                     setCurrentScreen('DASHBOARD');
                  }} 
               />;
      case 'DASHBOARD':
        return <Dashboard 
                  transactionData={transactionData} 
                  riskData={riskData}
                  onRestart={() => {
                    setTransactionData(null);
                    setRiskData(null);
                    setCurrentScreen('LANDING');
                  }}
               />;
      default:
        return <Landing onStart={() => setCurrentScreen('INPUT')} />;
    }
  }

  return (
    <div className="app-container">
      {renderScreen()}
      
      <div className="toast-container">
        {alerts.map(alert => (
          <div key={alert.id} className="toast">
            <span style={{ color: 'var(--neon-purple)', marginRight: '8px', fontWeight: 'bold' }}>[SYS]</span>
            {alert.msg}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
