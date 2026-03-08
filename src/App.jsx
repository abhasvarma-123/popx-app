import React, { useState } from 'react';
import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import CreateAccountPage from './pages/CreateAccountPage';
import AccountSettingsPage from './pages/AccountSettingsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [userData, setUserData] = useState({
    name: 'Marry Doe',
    email: 'Marry@Gmail.Com',
  });

  const navigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage navigate={navigate} />;
      case 'login':
        return <LoginPage navigate={navigate} />;
      case 'create-account':
        return <CreateAccountPage navigate={navigate} setUserData={setUserData} />;
      case 'account-settings':
        return <AccountSettingsPage navigate={navigate} userData={userData} />;
      default:
        return <WelcomePage navigate={navigate} />;
    }
  };

  return (
    <div className="phone-wrapper">
      {renderPage()}
    </div>
  );
}

export default App;
