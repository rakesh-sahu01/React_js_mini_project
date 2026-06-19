import React, { useState } from 'react';
import { ListOrdered, ArrowUpDown } from 'lucide-react';
import './QueueList.css';

const INITIAL_QUEUE = [
  { id: 'Q-7182', vessel: 'Evergreen Star', origin: 'Shanghai', deadline: '2026-06-20T10:00:00Z', status: 'urgent' },
  { id: 'Q-2910', vessel: 'Maersk Horizon', origin: 'Rotterdam', deadline: '2026-06-25T14:30:00Z', status: 'normal' },
  { id: 'Q-8834', vessel: 'CMA CGM Vela', origin: 'Singapore', deadline: '2026-06-19T18:00:00Z', status: 'urgent' },
  { id: 'Q-1045', vessel: 'Hapag-Lloyd Express', origin: 'Hamburg', deadline: '2026-06-22T08:15:00Z', status: 'delayed' },
  { id: 'Q-5521', vessel: 'MSC Oscar', origin: 'Busan', deadline: '2026-06-28T12:00:00Z', status: 'normal' },
];

const QueueList = () => {
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'

  const handleSortByDeadline = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSortOrder(newOrder);

    const sortedQueue = [...queue].sort((a, b) => {
      const dateA = new Date(a.deadline).getTime();
      const dateB = new Date(b.deadline).getTime();
      return newOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

    setQueue(sortedQueue);
  };

  // Sort initially
  React.useEffect(() => {
    handleSortByDeadline();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', { 
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="glass-card queue-list">
      <div className="queue-header">
        <h2><ListOrdered size={20} className="text-accent-cyan" /> Port Queue Organizer</h2>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vessel</th>
              <th>Origin</th>
              <th onClick={handleSortByDeadline} style={{ cursor: 'pointer' }}>
                Deadline <ArrowUpDown size={14} style={{ display: 'inline', marginLeft: '4px' }} />
              </th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {queue.map(item => (
              <tr key={item.id}>
                <td style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{item.id}</td>
                <td>{item.vessel}</td>
                <td>{item.origin}</td>
                <td>{formatDate(item.deadline)}</td>
                <td>
                  <span className={`status-badge status-${item.status}`}>
                    {item.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QueueList;
