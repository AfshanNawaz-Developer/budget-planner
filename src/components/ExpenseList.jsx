import React from 'react';

function ExpenseList({ expenses, onDelete }) {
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

  const categoryStyle = {
    fontWeight: 'bold',
    color: '#FF5722',
    fontSize: '0.9rem'
  };

  const descriptionStyle = {
    fontSize: '0.9rem',
    color: '#666',
    marginTop: '0.25rem'
  };

  const dateStyle = {
    fontSize: '0.8rem',
    color: '#666'
  };

  const amountStyle = {
    fontWeight: 'bold',
    color: '#FF5722',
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
      <h3 style={{ marginBottom: '1rem', color: '#FF5722' }}>Expense History</h3>
      {expenses.length === 0 ? (
        <p style={emptyStyle}>No expense entries yet</p>
      ) : (
        <ul style={listStyle}>
          {expenses.map(expense => (
            <li 
              key={expense.id} 
              style={itemStyle}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9f9f9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div>
                <div style={categoryStyle}>{expense.category}</div>
                {expense.description && (
                  <div style={descriptionStyle}>{expense.description}</div>
                )}
                <div style={dateStyle}>{new Date(expense.date).toLocaleDateString()}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={amountStyle}>${Number(expense.amount).toFixed(2)}</span>
                <button 
                  onClick={() => onDelete(expense.id)}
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

export default ExpenseList;