import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Lock } from 'lucide-react';
import './AccessManager.css';

const AccessManager = () => {
  const [role, setRole] = useState('carrier'); // admin, carrier, customs

  return (
    <div className="access-manager">
      <div className="access-header">
        <h3><Lock size={18} className="text-accent-cyan" /> Carrier Access</h3>
        <select 
          className="role-selector" 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="carrier">Carrier A View</option>
          <option value="customs">Customs Officer View</option>
          <option value="admin">System Admin View</option>
        </select>
      </div>

      <div className="security-tags">
        <span className="tag tag-secure"><ShieldCheck size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:'4px'}}/> Basic Info</span>
        
        {role !== 'carrier' && (
          <span className="tag tag-secure"><ShieldCheck size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:'4px'}}/> Cargo Valuation</span>
        )}
        
        {role === 'admin' && (
          <span className="tag tag-secure"><ShieldCheck size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:'4px'}}/> Master Routing</span>
        )}

        {role === 'carrier' && (
          <span className="tag" title="Hidden from Carrier"><ShieldAlert size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:'4px'}}/> Cargo Valuation (Redacted)</span>
        )}
      </div>

      <div className="booking-details">
        <div><strong>Booking Ref:</strong> BK-9021-X</div>
        {role === 'admin' ? (
          <div style={{ marginTop: '0.5rem' }}><strong>Routing:</strong> CN-SHA -&gt; US-LAX (Direct)</div>
        ) : (
          <div className="access-denied" style={{ marginTop: '0.5rem' }}>
            Routing details restricted to Admin level.
          </div>
        )}
      </div>
    </div>
  );
};

export default AccessManager;
