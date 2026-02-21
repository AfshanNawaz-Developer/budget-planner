import React from 'react';

function Header({ user, onLogout }) {
  const headerStyle = {
    backgroundColor: '#4CAF50',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const titleStyle = {
    margin: 0,
    fontSize: '1.5rem',
    fontWeight: 'bold'
  };

  const userInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  };

  const emailStyle = {
    fontSize: '0.9rem',
    opacity: 0.9
  };

  const logoutBtnStyle = {
    padding: '0.5rem 1rem',
    backgroundColor: '#FF5722',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'background-color 0.3s'
  };

  return (
    <header style={headerStyle}>
      <h1 style={titleStyle}>💰 Budget Planner</h1>
      {user && (
        <div style={userInfoStyle}>
          <span style={emailStyle}>{user.email}</span>
          <button 
            onClick={onLogout} 
            style={logoutBtnStyle}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#F4511E'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#FF5722'}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;