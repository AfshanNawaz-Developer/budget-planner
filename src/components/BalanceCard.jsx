import React from 'react';

function BalanceCard({ title, amount, color }) {
  const cardStyle = {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    borderLeft: `4px solid ${color}`,
    transition: 'transform 0.2s, box-shadow 0.2s'
  };

  const titleStyle = {
    margin: '0 0 0.5rem 0',
    color: '#666',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  const amountStyle = {
    margin: 0,
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#212121'
  };

  return (
    <div 
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
      }}
    >
      <h3 style={titleStyle}>{title}</h3>
      <p style={amountStyle}>${Number(amount).toFixed(2)}</p>
    </div>
  );
}

export default BalanceCard;
