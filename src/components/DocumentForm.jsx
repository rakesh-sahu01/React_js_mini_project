import React, { useState, useRef } from 'react';
import { Undo2, RotateCcw, Save, FileText, CheckCircle2 } from 'lucide-react';
import './DocumentForm.css';

const INITIAL_STATE = {
  shipperName: '',
  consigneeName: '',
  originPort: '',
  destinationPort: '',
  cargoWeight: '',
  hsCode: ''
};

const DocumentForm = ({ onSave }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [history, setHistory] = useState([INITIAL_STATE]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  
  // Ref to track if we just undid, to avoid adding to history again on the same render cycle
  const isUndoing = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    
    setFormData(newData);
    setSaved(false);

    // Add to history
    if (!isUndoing.current) {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newData);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
    isUndoing.current = false;
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      isUndoing.current = true;
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      setFormData(history[prevIndex]);
      setSaved(false);
    }
  };

  const handleReset = () => {
    isUndoing.current = true;
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(INITIAL_STATE);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setFormData(INITIAL_STATE);
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    // In a real app, this would submit the form data to an API
    if (onSave) onSave(formData);
    setTimeout(() => setSaved(false), 3000);
  };

  const canUndo = historyIndex > 0;

  return (
    <div className="glass-card document-form">
      <div className="form-header">
        <h2><FileText size={20} className="text-accent-cyan" /> Customs Declaration (Bill of Lading)</h2>
        <div className="form-actions">
          <button 
            className="btn btn-secondary" 
            onClick={handleUndo} 
            disabled={!canUndo}
            title="Undo last edit"
          >
            <Undo2 size={16} /> Undo
          </button>
          <button className="btn btn-secondary" onClick={handleReset} title="Reset form">
            <RotateCcw size={16} /> Reset
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            {saved ? <CheckCircle2 size={16} /> : <Save size={16} />} 
            {saved ? 'Saved' : 'Save Form'}
          </button>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Shipper Name</label>
          <input 
            type="text" 
            name="shipperName" 
            value={formData.shipperName} 
            onChange={handleChange} 
            className="input-field" 
            placeholder="Global Exports Inc."
          />
        </div>
        <div className="form-group">
          <label>Consignee Name</label>
          <input 
            type="text" 
            name="consigneeName" 
            value={formData.consigneeName} 
            onChange={handleChange} 
            className="input-field"
            placeholder="Mega Imports Ltd."
          />
        </div>
        <div className="form-group">
          <label>Port of Loading (Origin)</label>
          <input 
            type="text" 
            name="originPort" 
            value={formData.originPort} 
            onChange={handleChange} 
            className="input-field"
            placeholder="Shanghai, CN"
          />
        </div>
        <div className="form-group">
          <label>Port of Discharge (Destination)</label>
          <input 
            type="text" 
            name="destinationPort" 
            value={formData.destinationPort} 
            onChange={handleChange} 
            className="input-field"
            placeholder="Los Angeles, US"
          />
        </div>
        <div className="form-group">
          <label>Gross Weight (kg)</label>
          <input 
            type="number" 
            name="cargoWeight" 
            value={formData.cargoWeight} 
            onChange={handleChange} 
            className="input-field"
            placeholder="24500"
          />
        </div>
        <div className="form-group">
          <label>Primary HS Code</label>
          <input 
            type="text" 
            name="hsCode" 
            value={formData.hsCode} 
            onChange={handleChange} 
            className="input-field"
            placeholder="8517.12"
          />
        </div>
      </div>

      <div className="history-status">
        <span>History log: {history.length} state(s) saved. You are viewing state {historyIndex + 1}.</span>
      </div>
    </div>
  );
};

export default DocumentForm;
