import React from 'react';

function MonthlySummary({ incomes, expenses }) {
  // Group expenses by category
  const categoryTotals = expenses.reduce((acc, expense) => {
    const category = expense.category;
    acc[category] = (acc[category] || 0) + Number(expense.amount);
    return acc;
  }, {});

  const containerStyle = {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginTop: '2rem'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '1rem',
    marginTop: '1rem'
  };

  const categoryStyle = {
    padding: '1rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '4px',
    textAlign: 'center'
  };

  return (
    <div style={containerStyle}>
      <h3 style={{ marginBottom: '1rem', color: '#2196F3' }}>Monthly Summary</h3>
      {Object.keys(categoryTotals).length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>No expenses this month</p>
      ) : (
        <div style={gridStyle}>
          {Object.entries(categoryTotals).map(([category, total]) => (
            <div key={category} style={categoryStyle}>
              <div style={{ fontWeight: 'bold', color: '#FF5722', marginBottom: '0.5rem' }}>
                {category}
              </div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                ${total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MonthlySummary;