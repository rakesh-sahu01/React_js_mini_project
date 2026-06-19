import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TrackerWidget from './components/TrackerWidget';
import DocumentForm from './components/DocumentForm';
import QueueList from './components/QueueList';
import HistoryList from './components/HistoryList';
import FuelCalculator from './components/FuelCalculator';
import TaxSearch from './components/TaxSearch';
import AccessManager from './components/AccessManager';
import ErrorShield from './components/ErrorShield';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="dashboard-grid">
            <div className="dashboard-full-width">
              <TrackerWidget />
            </div>
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <TaxSearch />
            </div>
          </div>
        );
      case 'queue':
        return (
          <div className="dashboard-grid">
            <div className="dashboard-full-width">
              <QueueList />
            </div>
          </div>
        );
      case 'history':
        return (
          <div className="dashboard-grid">
            <div className="dashboard-full-width">
              <HistoryList />
            </div>
          </div>
        );
      case 'docs':
        return (
          <div className="dashboard-grid">
            <div className="dashboard-full-width">
              <ErrorShield>
                <DocumentForm />
              </ErrorShield>
            </div>
          </div>
        );
      case 'fuel':
        return (
          <div className="dashboard-grid">
            <div className="glass-card dashboard-full-width" style={{ padding: 0, border: 'none', background: 'transparent' }}>
              <FuelCalculator />
            </div>
          </div>
        );
      case 'access':
        return (
          <div className="dashboard-grid">
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <AccessManager />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'ShipGazer Overview';
      case 'queue': return 'Port Queue Management';
      case 'history': return 'Shipping History Log';
      case 'docs': return 'Customs Documentation';
      case 'fuel': return 'Fuel Cost Calculator';
      case 'access': return 'Access Management';
      default: return 'ShipGazer';
    }
  };

  const getPageDescription = () => {
    switch (activeTab) {
      case 'dashboard': return 'Real-time tracking and logistics management';
      case 'queue': return 'Prioritize and organize incoming vessels';
      case 'history': return 'Browse past shipping records efficiently';
      case 'docs': return 'Secure document handling and submission';
      case 'fuel': return 'Estimate shipping costs based on current fuel rates';
      case 'access': return 'Manage carrier and admin security clearances';
      default: return '';
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        <header className="dashboard-header">
          <h1>{getPageTitle()}</h1>
          <p>{getPageDescription()}</p>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
