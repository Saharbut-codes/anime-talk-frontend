/*import React, { useState } from 'react';

const ShareButton = ({ videoUrl, jobId }) => {
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareLinks = [
    { name: 'Copy Link', icon: '🔗', action: () => copyToClipboard() },
    { name: 'Twitter', icon: '🐦', url: `https://twitter.com/intent/tweet?text=Check out my AI animated video!&url=${encodeURIComponent(videoUrl)}` },
    { name: 'WhatsApp', icon: '💬', url: `https://wa.me/?text=${encodeURIComponent(`Check out my AI animated video! ${videoUrl}`)}` },
    { name: 'Facebook', icon: '📘', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(videoUrl)}` },
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(videoUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setShowShare(!showShare)}
        style={{
          padding: '12px 24px',
          borderRadius: 10,
          cursor: 'pointer',
          background: 'transparent',
          border: '1.5px solid rgba(65,74,55,0.2)',
          color: '#414A37',
          fontSize: 13,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        🔗 Share Video
      </button>
      
      {showShare && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          marginTop: 10,
          background: 'white',
          borderRadius: 12,
          boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
          padding: 12,
          minWidth: 180,
          zIndex: 1000,
        }}>
          {shareLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (link.name === 'Copy Link') {
                  e.preventDefault();
                  link.action();
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                textDecoration: 'none',
                color: '#414A37',
                borderRadius: 8,
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(153,116,74,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span>{link.icon}</span>
              <span>{link.name}</span>
              {link.name === 'Copy Link' && copied && (
                <span style={{ marginLeft: 'auto', fontSize: 11, color: '#4a9e4a' }}>✓</span>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShareButton;*/