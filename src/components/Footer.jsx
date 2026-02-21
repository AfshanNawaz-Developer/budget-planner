import React from 'react';

function Footer() {
  const footerStyle = {
    backgroundColor: '#212121',
    color: 'white',
    textAlign: 'center',
    padding: '1.5rem',
    marginTop: '3rem'
  };

  return (
    <footer style={footerStyle}>
      <p>© 2024 Budget Planner. All rights reserved.</p>
      <p style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.5rem' }}>
        Track your income & expenses wisely
      </p>
    </footer>
  );
}

export default Footer;