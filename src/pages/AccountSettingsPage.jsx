import React, { useRef } from 'react';
import './AccountSettingsPage.css';

function CameraIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 17C14.2091 17 16 15.2091 16 13C16 10.7909 14.2091 9 12 9C9.79086 9 8 10.7909 8 13C8 15.2091 9.79086 17 12 17Z"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccountSettingsPage({ navigate, userData }) {
  const fileRef = useRef(null);

  return (
    <div className="settings-page">
      {/* Header */}
      <div className="settings-header">
        <h2 className="settings-header-title">Account Settings</h2>
      </div>

      {/* Profile section */}
      <div className="settings-body">
        <div className="profile-section">
          {/* Avatar */}
          <div className="avatar-wrapper">
            <div className="avatar">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Profile"
                className="avatar-img"
              />
            </div>
            <button
              className="camera-btn"
              onClick={() => fileRef.current?.click()}
              aria-label="Change photo"
            >
              <CameraIcon />
            </button>
            <input type="file" accept="image/*" ref={fileRef} style={{ display: 'none' }} />
          </div>

          {/* User info */}
          <div className="profile-info">
            <p className="profile-name">{userData?.name || 'Marry Doe'}</p>
            <p className="profile-email">{userData?.email || 'Marry@Gmail.Com'}</p>
          </div>
        </div>

        {/* Bio text */}
        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        {/* Divider */}
        <div className="divider" />
      </div>
    </div>
  );
}

export default AccountSettingsPage;
