import React from 'react';
import { Anchor, LayoutDashboard, FileText, ListOrdered, History, Calculator, Settings, HelpCircle } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeTab, onTabChange }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Anchor size={28} />
        <span>ShipGazer</span>
      </div>
      
      <nav className="sidebar-nav">
        <div 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => onTabChange('dashboard')}
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>
        <div 
          className={`nav-item ${activeTab === 'queue' ? 'active' : ''}`}
          onClick={() => onTabChange('queue')}
        >
          <ListOrdered size={20} />
          <span>Port Queue</span>
        </div>
        <div 
          className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => onTabChange('history')}
        >
          <History size={20} />
          <span>History Log</span>
        </div>
        <div 
          className={`nav-item ${activeTab === 'docs' ? 'active' : ''}`}
          onClick={() => onTabChange('docs')}
        >
          <FileText size={20} />
          <span>Customs Docs</span>
        </div>
        <div 
          className={`nav-item ${activeTab === 'fuel' ? 'active' : ''}`}
          onClick={() => onTabChange('fuel')}
        >
          <Calculator size={20} />
          <span>Fuel Calculator</span>
        </div>
      </nav>

      <div className="sidebar-footer">
        <div 
          className={`nav-item ${activeTab === 'access' ? 'active' : ''}`}
          onClick={() => onTabChange('access')}
        >
          <Settings size={20} />
          <span>Access Manager</span>
        </div>
        <div className="nav-item">
          <HelpCircle size={20} />
          <span>Support</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
