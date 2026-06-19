import React, { useState, useEffect } from 'react';
import { Package, Ship, Anchor, FileCheck, CheckCircle, Bell, ShieldCheck } from 'lucide-react';
import './TrackerWidget.css';

const CONTAINERS = [
  { id: 'CONT-892415-X', vessel: 'Evergreen Star' },
  { id: 'CONT-339100-Y', vessel: 'Maersk Horizon' },
  { id: 'CONT-110022-Z', vessel: 'CMA CGM Vela' },
];

const INITIAL_STEPS = [
  { id: 'warehouse', label: 'Warehouse', icon: Package, date: 'Oct 12, 08:00 AM' },
  { id: 'port_origin', label: 'Port Origin', icon: Anchor, date: 'Pending' },
  { id: 'ocean', label: 'Ocean Transit', icon: Ship, date: 'Pending' },
  { id: 'customs', label: 'Customs', icon: FileCheck, date: 'Pending' },
  { id: 'delivered', label: 'Delivered', icon: CheckCircle, date: 'Pending' }
];

const TrackerWidget = () => {
  const [selectedContainer, setSelectedContainer] = useState(CONTAINERS[0].id);
  const [toasts, setToasts] = useState([]);
  
  // Cooldown timer state
  const [cooldownTime, setCooldownTime] = useState(0);

  // Only store dynamic data (step index and dates) in state, not the components
  const [containerStates, setContainerStates] = useState({
    'CONT-892415-X': { step: 1, dates: ['Oct 12, 08:00 AM', 'Pending', 'Pending', 'Pending', 'Pending'] },
    'CONT-339100-Y': { step: 0, dates: ['Pending', 'Pending', 'Pending', 'Pending', 'Pending'] },
    'CONT-110022-Z': { step: 3, dates: ['Completed', 'Completed', 'Completed', 'In Progress', 'Pending'] },
  });

  const currentState = containerStates[selectedContainer];
  const currentStep = currentState.step;

  // Calculate progress width
  const progressWidth = `${(currentStep / (INITIAL_STEPS.length - 1)) * 100}%`;
  const [animatedWidth, setAnimatedWidth] = useState('0%');

  useEffect(() => {
    // Animate the progress bar when currentStep or container changes
    setAnimatedWidth(progressWidth);
  }, [progressWidth, selectedContainer]);

  // Handle cooldown timer countdown
  useEffect(() => {
    if (cooldownTime > 0) {
      const timer = setTimeout(() => setCooldownTime(c => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldownTime]);

  const showToast = (msg) => {
    const newToast = { id: Date.now(), msg };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(currentToasts => currentToasts.filter(t => t.id !== newToast.id));
    }, 4000);
  };

  const advanceStep = (targetStep) => {
    let notificationMsg = '';
    if (targetStep === 1) notificationMsg = "Port Entry Authorized";
    else if (targetStep === 2) notificationMsg = "Departure Permission Granted: Vessel has left the port.";
    else if (targetStep === 3) notificationMsg = "Customs Clearance Granted: Documents approved.";
    else if (targetStep === 4) notificationMsg = "Delivery Confirmed: Container reached final destination.";

    showToast(notificationMsg);
    setCooldownTime(120); // 2 minute cooldown before next action is allowed

    setContainerStates(prev => {
      const newState = { ...prev };
      const activeContainer = { 
        step: targetStep, 
        dates: [...prev[selectedContainer].dates] 
      };
      
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
      
      activeContainer.dates[currentStep] = 'Completed';
      activeContainer.dates[targetStep] = `Today, ${timeStr}`;
      
      newState[selectedContainer] = activeContainer;
      return newState;
    });
  };

  const handleActionClick = () => {
    if (currentStep >= INITIAL_STEPS.length - 1 || cooldownTime > 0) return;

    const nextStep = currentStep + 1;
    advanceStep(nextStep);
  };

  const getButtonText = () => {
    if (cooldownTime > 0) {
      const minutes = Math.floor(cooldownTime / 60);
      const seconds = (cooldownTime % 60).toString().padStart(2, '0');
      return `Processing... (${minutes}:${seconds})`;
    }
    if (currentStep === 0) return "Authorize Port Entry";
    if (currentStep === 1) return "Authorize Departure";
    if (currentStep === 2) return "Review Customs Docs";
    if (currentStep === 3) return "Confirm Delivery";
    return "Journey Complete";
  };

  return (
    <div className="glass-card tracker-widget" style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Toast Notifications Overlay */}
      <div className="tracker-toasts">
        {toasts.map(toast => (
          <div key={toast.id} className="toast">
            <Bell size={16} /> {toast.msg}
          </div>
        ))}
      </div>

      <div className="tracker-header">
        <div className="tracker-title-area">
          <h2>Interactive Journey Tracker</h2>
          <select 
            className="vessel-select"
            value={selectedContainer}
            onChange={(e) => setSelectedContainer(e.target.value)}
          >
            {CONTAINERS.map(c => (
              <option key={c.id} value={c.id}>
                {c.id} ({c.vessel})
              </option>
            ))}
          </select>
        </div>
        
        <div className="tracker-controls">
          <button 
            className="btn btn-authorize" 
            onClick={handleActionClick}
            disabled={currentStep >= INITIAL_STEPS.length - 1 || cooldownTime > 0}
            style={cooldownTime > 0 ? { opacity: 0.7, cursor: 'wait' } : {}}
          >
            <ShieldCheck size={18} /> {getButtonText()}
          </button>
        </div>
      </div>

      <div className="stepper-container">
        <div className="progress-line" style={{ width: animatedWidth }} />
        
        {INITIAL_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          const displayDate = currentState.dates[index];
          
          let stepClass = 'step';
          if (isCompleted) stepClass += ' completed';
          if (isActive) stepClass += ' active';

          return (
            <div key={step.id} className={stepClass}>
              <div className="step-icon">
                <Icon size={24} />
              </div>
              <div className="step-content">
                <div className="step-title">{step.label}</div>
                <div className="step-date">{displayDate}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackerWidget;
