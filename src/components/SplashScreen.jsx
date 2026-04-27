import React, { useEffect, useState } from 'react';
import './SplashScreen.css';

function SplashScreen({ onComplete }) {
  const [fadeOut, setFadeOut] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  
  const messages = [
    "Initializing AI...",
    "Loading models...",
    "Preparing animation engine...",
    "Welcome to Talkify! ✨"
  ];

  useEffect(() => {
    // Change message every 800ms
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev < messages.length - 1) return prev + 1;
        return prev;
      });
    }, 800);

    // Fade out after 3 seconds
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        onComplete();
      }, 500);
    }, 3000);

    return () => {
      clearInterval(messageInterval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`}>
      <div className="splash-content">
        <div className="splash-logo">🎭</div>
        <h1 className="splash-title">TALKIFY</h1>
        <p className="splash-tagline">Make Your Images Talk</p>
        
        <div className="splash-loading">
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        
        <p className="splash-message">{messages[messageIndex]}</p>
        
        <div className="splash-welcome">
          welcome.to.talkify
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;