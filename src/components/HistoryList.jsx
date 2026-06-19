import React, { useState, useRef, useEffect, useMemo } from 'react';
import { History } from 'lucide-react';
import './HistoryList.css';

// Generate 10,000 mock records
const TOTAL_ITEMS = 10000;
const ITEM_HEIGHT = 48; // px

const generateMockData = () => {
  const data = [];
  const startId = 100000;
  for (let i = 0; i < TOTAL_ITEMS; i++) {
    data.push({
      id: `H-${startId + i}`,
      detail: `Cargo from ${['Shanghai', 'Rotterdam', 'Singapore', 'Los Angeles', 'Hamburg'][i % 5]} to ${['New York', 'Dubai', 'Tokyo', 'Sydney', 'London'][(i + 2) % 5]}`,
      date: `2026-0${1 + (i % 6)}-${10 + (i % 20)}`
    });
  }
  return data;
};

const HistoryList = () => {
  const data = useMemo(() => generateMockData(), []);
  const viewportRef = useRef(null);
  
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);

  useEffect(() => {
    if (viewportRef.current) {
      setViewportHeight(viewportRef.current.clientHeight);
    }
  }, []);

  const handleScroll = (e) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
  const endIndex = Math.min(
    TOTAL_ITEMS - 1,
    startIndex + Math.ceil(viewportHeight / ITEM_HEIGHT) + 2 // render a few extra items for buffer
  );

  const visibleItems = [];
  for (let i = startIndex; i <= endIndex; i++) {
    if (data[i]) {
      visibleItems.push(
        <div 
          key={data[i].id} 
          className="history-item"
          style={{ height: ITEM_HEIGHT, top: i * ITEM_HEIGHT }}
        >
          <div className="history-item-id">{data[i].id}</div>
          <div className="history-item-detail">{data[i].detail}</div>
          <div className="history-item-date">{data[i].date}</div>
        </div>
      );
    }
  }

  return (
    <div className="glass-card history-list">
      <div className="history-header">
        <h2><History size={20} className="text-accent-cyan" /> Lag-Free History List</h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Showing {TOTAL_ITEMS.toLocaleString()} records
        </span>
      </div>

      <div 
        className="virtual-scroll-viewport" 
        ref={viewportRef} 
        onScroll={handleScroll}
      >
        <div 
          className="virtual-scroll-container" 
          style={{ height: TOTAL_ITEMS * ITEM_HEIGHT }}
        >
          {visibleItems}
        </div>
      </div>
    </div>
  );
};

export default HistoryList;
