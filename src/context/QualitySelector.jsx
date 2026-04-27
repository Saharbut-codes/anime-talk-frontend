/*import React from 'react';

const QualitySelector = ({ quality, setQuality }) => {
  const qualities = [
    { value: '480p', label: '480p (Fast)', time: '~45 min' },
    { value: '720p', label: '720p (Recommended)', time: '~1 hour' },
    { value: '1080p', label: '1080p (Best Quality)', time: '~1.5 hours' },
  ];

  return (
    <div style={{
      display: 'flex',
      gap: 10,
      marginTop: 10,
    }}>
      {qualities.map((q) => (
        <button
          key={q.value}
          onClick={() => setQuality(q.value)}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: 8,
            cursor: 'pointer',
            fontFamily: "'Segoe UI', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            background: quality === q.value ? 'linear-gradient(135deg, #414A37, #99744A)' : 'white',
            border: quality === q.value ? 'none' : '1.5px solid rgba(65,74,55,0.2)',
            color: quality === q.value ? 'white' : '#414A37',
            transition: 'all 0.2s',
          }}
        >
          <div>{q.label}</div>
          <div style={{ fontSize: 10, marginTop: 4, opacity: 0.8 }}>{q.time}</div>
        </button>
      ))}
    </div>
  );
};

export default QualitySelector;*/