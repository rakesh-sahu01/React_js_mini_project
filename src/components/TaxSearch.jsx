import React, { useState } from 'react';
import { Search, Globe, Info } from 'lucide-react';
import './TaxSearch.css';

const TAX_DB = [
  { code: '8517.12', desc: 'Smartphones and cellphones', rate: '0%', category: 'Electronics', restrictions: 'None' },
  { code: '8471.30', desc: 'Laptops and portable computers', rate: '0%', category: 'Electronics', restrictions: 'Lithium battery limits' },
  { code: '8703.23', desc: 'Vehicles, engine 1500-3000cc', rate: '2.5%', category: 'Automotive', restrictions: 'EPA & DOT compliance' },
  { code: '6109.10', desc: 'T-shirts, singlets of cotton', rate: '16.5%', category: 'Apparel', restrictions: 'Textile quota tracking' },
  { code: '9403.50', desc: 'Wooden furniture', rate: 'Free', category: 'Furniture', restrictions: 'Lacey Act Declaration' },
  { code: '3926.90', desc: 'Other articles of plastics', rate: '5.3%', category: 'Materials', restrictions: 'None' },
];

const TaxSearch = () => {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredDB = TAX_DB.filter(
    item => item.desc.toLowerCase().includes(query.toLowerCase()) || 
            item.code.includes(query)
  );

  return (
    <div className="tax-search">
      <div className="tax-header">
        <h3><Globe size={18} className="text-accent-cyan" /> Smart Tax Code Search</h3>
      </div>
      
      <div className="search-input-wrapper">
        <Search size={16} className="search-icon" />
        <input 
          type="text" 
          className="search-input"
          placeholder="Search cargo item (e.g., Laptops)..." 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
            setSelectedItem(null);
          }}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)} // delay to allow click
        />
      </div>

      {showDropdown && query.length > 0 && (
        <div className="suggestions-dropdown">
          {filteredDB.length > 0 ? (
            filteredDB.map(item => (
              <div 
                key={item.code} 
                className="suggestion-item"
                onClick={() => {
                  setQuery(item.desc);
                  setSelectedItem(item);
                  setShowDropdown(false);
                }}
              >
                <span className="item-desc">{item.desc}</span>
                <span className="hs-code">{item.code}</span>
              </div>
            ))
          ) : (
            <div className="suggestion-item">
              <span className="item-desc">No HS codes found for "{query}"</span>
            </div>
          )}
        </div>
      )}

      {selectedItem && (
        <div className="cargo-details-card">
          <h4><Info size={16} className="info-icon" /> Cargo Details</h4>
          <div className="details-grid">
            <div className="detail-item">
              <span className="label">HS Code</span>
              <span className="value hs-code-value">{selectedItem.code}</span>
            </div>
            <div className="detail-item">
              <span className="label">Category</span>
              <span className="value">{selectedItem.category}</span>
            </div>
            <div className="detail-item">
              <span className="label">Est. Tax Rate</span>
              <span className="value rate-value">{selectedItem.rate}</span>
            </div>
            <div className="detail-item">
              <span className="label">Restrictions</span>
              <span className="value">{selectedItem.restrictions}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaxSearch;
