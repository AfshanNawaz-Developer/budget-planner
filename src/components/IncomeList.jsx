import React from 'react';

function IncomeList({ incomes, onDelete }) {
  const containerStyle = {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const listStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0
  };

  const itemStyle = {
    padding: '1rem',
    borderBottom: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'background-color 0.2s'
  };

  const sourceStyle = {
    fontWeight: 'bold',
    color: '#212121'
  };

  const dateStyle = {
    fontSize: '0.8rem',
    color: '#666'
  };

  const amountStyle = {
    fontWeight: 'bold',
    color: '#4CAF50',
    marginRight: '1rem'
  };

  const deleteBtnStyle = {
    padding: '0.25rem 0.5rem',
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  };

  const emptyStyle = {
    textAlign: 'center',
    color: '#666',
    padding: '2rem'
  };

  return (
    <div style={containerStyle}>
      <h3 style={{ marginBottom: '1rem', color: '#4CAF50' }}>Income History</h3>
      {incomes.length === 0 ? (
        <p style={emptyStyle}>No income entries yet</p>
      ) : (
        <ul style={listStyle}>
          {incomes.map(income => (
            <li 
              key={income.id} 
              style={itemStyle}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9f9f9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div>
                <div style={sourceStyle}>{income.source}</div>
                <div style={dateStyle}>{new Date(income.date).toLocaleDateString()}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={amountStyle}>${Number(income.amount).toFixed(2)}</span>
                <button 
                  onClick={() => onDelete(income.id)}
                  style={deleteBtnStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#cc0000'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#ff4444'}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default IncomeList;