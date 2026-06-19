import React, { useState, useEffect } from 'react';
import { Calculator } from 'lucide-react';
import './FuelCalculator.css';

const FuelCalculator = () => {
  const [distance, setDistance] = useState(5000); // nautical miles
  const [fuelPrice, setFuelPrice] = useState(650); // USD per ton
  const [baseCost, setBaseCost] = useState(25000); // USD
  
  // Assuming a ship uses 0.1 tons of fuel per nautical mile
  const fuelEfficiency = 0.1;
  
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    const calculatedFuelCost = distance * fuelEfficiency * fuelPrice;
    setTotalCost(baseCost + calculatedFuelCost);
  }, [distance, fuelPrice, baseCost]);

  return (
    <div className="glass-card fuel-calculator">
      <div className="fuel-header">
        <Calculator size={20} className="text-accent-cyan" />
        <h2>Fuel Cost Calculator</h2>
      </div>

      <div className="calc-grid">
        <div className="calc-group">
          <label>Voyage Distance</label>
          <div className="calc-input-wrapper">
            <input 
              type="number" 
              value={distance} 
              onChange={(e) => setDistance(Number(e.target.value))} 
              min="0"
            />
            <span className="calc-input-suffix">nm</span>
          </div>
        </div>

        <div className="calc-group">
          <label>Current Fuel Price (VLSFO)</label>
          <div className="calc-input-wrapper">
            <span className="calc-input-suffix" style={{ borderLeft: 'none', borderRight: '1px solid var(--border-color)' }}>$</span>
            <input 
              type="number" 
              value={fuelPrice} 
              onChange={(e) => setFuelPrice(Number(e.target.value))} 
              min="0"
            />
            <span className="calc-input-suffix">/ ton</span>
          </div>
        </div>

        <div className="calc-group">
          <label>Base Operational Cost</label>
          <div className="calc-input-wrapper">
            <span className="calc-input-suffix" style={{ borderLeft: 'none', borderRight: '1px solid var(--border-color)' }}>$</span>
            <input 
              type="number" 
              value={baseCost} 
              onChange={(e) => setBaseCost(Number(e.target.value))} 
              min="0"
            />
          </div>
        </div>
      </div>

      <div className="calc-result">
        <div className="calc-result-label">Estimated Total Cost</div>
        <div className="calc-result-value">
          ${totalCost.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        </div>
      </div>
    </div>
  );
};

export default FuelCalculator;
