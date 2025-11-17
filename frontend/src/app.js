import React, { useState } from 'react';
import Register from './components/register';
import Login from './components/Login';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('register');

  const handleSwitchToLogin = () => {
    setCurrentView('login');
  };

  const handleSwitchToRegister = () => {
    setCurrentView('register');
  };

  const handleRegisterSuccess = (user) => {
    console.log('User registered successfully:', user);
    // Bisa redirect ke dashboard atau tampilkan success message
  };

  const handleLoginSuccess = (user) => {
    console.log('User logged in successfully:', user);
    // Redirect ke dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div className="App">
      {currentView === 'register' ? (
        <Register 
          onSwitchToLogin={handleSwitchToLogin}
          onRegisterSuccess={handleRegisterSuccess}
        />
      ) : (
        <Login 
          onSwitchToRegister={handleSwitchToRegister}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}

export default App;