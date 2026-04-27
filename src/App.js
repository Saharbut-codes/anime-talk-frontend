import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import SplashScreen from './components/SplashScreen';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [showLogin, setShowLogin] = useState(true);
  const [showSplash, setShowSplash] = useState(true); // ✅ Splash screen state

  useEffect(() => {
    if (token) {
      console.log('User logged in');
    }
  }, [token]);

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('currentJobId');
    setToken(null);
  };

  // ✅ If splash screen is showing, show it
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  if (!token) {
    return (
      <div className="app">
        {showLogin ? (
          <Login onLogin={handleLogin} onSwitch={() => setShowLogin(false)} />
        ) : (
          <Register onRegister={handleLogin} onSwitch={() => setShowLogin(true)} />
        )}
      </div>
    );
  }

  return (
    <ThemeProvider>
      <Dashboard token={token} onLogout={handleLogout} />
    </ThemeProvider>
  );
}

export default App;