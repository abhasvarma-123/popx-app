import React from 'react';
import './WelcomePage.css';

function WelcomePage({ navigate }) {
  return (
    <div className="welcome-page">
      <div className="welcome-spacer" />
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
        <div className="welcome-actions">
          <button
            className="btn btn-primary"
            onClick={() => navigate('create-account')}
          >
            Create Account
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
