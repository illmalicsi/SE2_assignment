import React, { useState } from 'react';
import LoginDashboard from './Components/LoginDashboard';
import SignUp from './Components/SignUp';
import Dashboard from './Components/Dashboard';

function App() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  if (loggedIn) {
    return <Dashboard onLogout={() => setLoggedIn(false)} />;
  }

  return (
    <div className="App">
      {showSignUp ? (
        <SignUp onSwitchToLogin={() => setShowSignUp(false)} />
      ) : (
        <LoginDashboard onSwitchToSignUp={() => setShowSignUp(true)} onLoginSuccess={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
