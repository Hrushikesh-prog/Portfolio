import React, { useState, useEffect } from 'react';
import DisplayPortal from './components/DisplayPortal';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';

function App() {
  const [route, setRoute] = useState(() => {
    return window.location.pathname === '/admin' ? 'admin' : 'display';
  });
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // Default to dark mode
  });
  const [token, setToken] = useState(() => {
    return localStorage.getItem('adminToken') || '';
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Sync route on navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname === '/admin' ? 'admin' : 'display');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync Dark/Light theme class on HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Check auth token
  useEffect(() => {
    if (!token) {
      setIsAuthenticated(false);
      return;
    }
    fetch('/api/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.ok) {
          setIsAuthenticated(true);
        } else {
          localStorage.removeItem('adminToken');
          setToken('');
          setIsAuthenticated(false);
        }
      })
      .catch(() => {
        setIsAuthenticated(false);
      });
  }, [token]);

  const navigateTo = (newRoute) => {
    window.history.pushState({}, '', newRoute);
    setRoute(newRoute === '/admin' ? 'admin' : 'display');
  };

  const handleLoginSuccess = (newToken) => {
    localStorage.setItem('adminToken', newToken);
    setToken(newToken);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setIsAuthenticated(false);
    navigateTo('/');
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      {route === 'admin' ? (
        isAuthenticated ? (
          <AdminDashboard token={token} onLogout={handleLogout} navigateTo={navigateTo} darkMode={darkMode} setDarkMode={setDarkMode} />
        ) : (
          <AdminLogin onLoginSuccess={handleLoginSuccess} navigateTo={navigateTo} darkMode={darkMode} setDarkMode={setDarkMode} />
        )
      ) : (
        <DisplayPortal navigateTo={navigateTo} darkMode={darkMode} setDarkMode={setDarkMode} />
      )}
    </div>
  );
}

export default App;
