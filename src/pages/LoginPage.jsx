import React, { useState } from 'react';
import './LoginPage.css';

function LoginPage({ navigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email && password) {
      navigate('account-settings');
    }
  };

  return (
    <div className="login-page">
      <div className="login-content">
        <h1 className="login-title">
          Signin to your<br />
          PopX account
        </h1>
        <p className="login-subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <div className="form-fields">
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="input-field"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          className={`btn ${email && password ? 'btn-primary' : 'btn-gray'}`}
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="back-link" onClick={() => navigate('welcome')}>
          ← Back to Welcome
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
