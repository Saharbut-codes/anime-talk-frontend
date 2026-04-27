import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Initialize AOS
AOS.init({
  duration: 800,     // Animation duration in ms
  once: true,        // Animation happens only once
  offset: 100,       // Offset (in px) from the original trigger point
  delay: 0,          // Default delay
  easing: 'ease-in-out',  // Easing function
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);