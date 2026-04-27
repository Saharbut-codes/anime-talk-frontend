/*import React, { useState, useEffect } from 'react';

const HistoryPanel = ({ onLoadJob }) => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('videoHistory');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (jobId, imagePreview, status, finalUrl) => {
    const newEntry = {
      id: jobId,
      imagePreview,
      status,
      finalUrl,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
    };
    
    const updated = [newEntry, ...history].slice(0, 10); // Keep last 10
    setHistory(updated);
    localStorage.setItem('videoHistory', JSON.stringify(updated));
  };

  const deleteHistory = (id) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    localStorage.setItem('videoHistory', JSON.stringify(updated));
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: 20,
      border: '1.5px solid rgba(153,116,74,0.15)',
      overflow: 'hidden',
      marginTop: 30,
    }}>
      <div style={{
        padding: '18px 24px',
        borderBottom: '1px solid rgba(153,116,74,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 2, color: '#99744A', textTransform: 'uppercase', marginBottom: 2 }}>History</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#414A37' }}>Your Recent Videos</div>
        </div>
        <span style={{ fontSize: 12, color: '#99744A' }}>{history.length} videos</span>
      </div>
      
      <div style={{ maxHeight: 300, overflowY: 'auto' }}>
        {history.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: '#99744A' }}>
            No videos yet. Generate your first video!
          </div>
        ) : (
          history.map((item) => (
            <div key={item.id} style={{
              padding: 16,
              borderBottom: '1px solid rgba(153,116,74,0.1)',
              display: 'flex',
              gap: 15,
              alignItems: 'center',
              transition: 'background 0.2s',
              cursor: 'pointer',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(153,116,74,0.05)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <img
                src={item.imagePreview}
                alt="preview"
                style={{
                  width: 50,
                  height: 50,
                  objectFit: 'cover',
                  borderRadius: 8,
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#414A37' }}>
                  {item.date}
                </div>
                <div style={{ fontSize: 11, color: '#99744A', marginTop: 4 }}>
                  Status: {item.status === 'completed' ? '✅ Completed' : '⏳ Processing'}
                </div>
              </div>
              {item.finalUrl && (
                <a
                  href={item.finalUrl}
                  download
                  style={{
                    padding: '6px 12px',
                    borderRadius: 6,
                    background: 'linear-gradient(135deg, #414A37, #99744A)',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: 11,
                  }}
                >
                  Download
                </a>
              )}
              <button
                onClick={() => deleteHistory(item.id)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 6,
                  background: 'transparent',
                  border: '1px solid rgba(231,76,60,0.3)',
                  color: '#e74c3c',
                  cursor: 'pointer',
                  fontSize: 11,
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;*/