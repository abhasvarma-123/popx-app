import React, { useState } from 'react';
import './CreateAccountPage.css';

function CreateAccountPage({ navigate, setUserData }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (form.fullName && form.email && form.password) {
      setUserData({ name: form.fullName, email: form.email });
      navigate('account-settings');
    }
  };

  const isValid = form.fullName && form.email && form.password && form.phone;

  return (
    <div className="create-page">
      <div className="create-content">
        <h1 className="create-title">
          Create your<br />
          PopX account
        </h1>

        <div className="form-fields">
          <div className="input-group">
            <label className="input-label required">Full Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter full name"
              value={form.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label required">Phone number</label>
            <input
              type="tel"
              className="input-field"
              placeholder="Enter phone number"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label required">Email address</label>
            <input
              type="email"
              className="input-field"
              placeholder="Enter email address"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label required">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => handleChange('password', e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Company name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter company name"
              value={form.company}
              onChange={(e) => handleChange('company', e.target.value)}
            />
          </div>

          <div className="radio-group">
            <p className="radio-label">
              Are you an Agency?<span className="required-star">*</span>
            </p>
            <div className="radio-options">
              <label className="radio-option">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={form.isAgency === 'yes'}
                  onChange={() => handleChange('isAgency', 'yes')}
                />
                <span className="radio-custom" />
                Yes
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={form.isAgency === 'no'}
                  onChange={() => handleChange('isAgency', 'no')}
                />
                <span className="radio-custom" />
                No
              </label>
            </div>
          </div>
        </div>

        <button
          className={`btn ${isValid ? 'btn-primary' : 'btn-gray'}`}
          onClick={handleSubmit}
        >
          Create Account
        </button>

        <p className="back-link" onClick={() => navigate('welcome')}>
          ← Back to Welcome
        </p>
      </div>
    </div>
  );
}

export default CreateAccountPage;
