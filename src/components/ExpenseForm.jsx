import React, { useState } from 'react';

const categories = ['Food', 'Rent', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Healthcare', 'Education', 'Other'];

function ExpenseForm({ onAdd }) {
  const [formData, setFormData] = useState({
    amount: '',
    category: categories[0],
    description: '',
    date: new Date().toISOString().split('T')[0] 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) return;

   
    onAdd({
      ...formData,
      amount: parseFloat(formData.amount)
      
    });

   
    setFormData({
      amount: '',
      category: categories[0],
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const containerStyle = {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  };

  const inputStyle = {
    padding: '0.8rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    transition: 'border-color 0.3s'
  };

  const buttonStyle = {
    padding: '0.8rem',
    backgroundColor: '#FF5722',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    transition: 'background-color 0.3s'
  };

  return (
    <div style={containerStyle}>
      <h3 style={{ marginBottom: '1rem', color: '#FF5722' }}>Add Expense</h3>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          type="number"
          placeholder="Amount"
          value={formData.amount}
          onChange={(e) => setFormData({...formData, amount: e.target.value})}
          style={inputStyle}
          step="0.01"
          min="0"
          required
          onFocus={(e) => e.target.style.borderColor = '#FF5722'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
        <select
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
          style={inputStyle}
          required
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          style={inputStyle}
        />
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({...formData, date: e.target.value})}
          style={inputStyle}
          required
        />
        <button 
          type="submit" 
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#F4511E'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#FF5722'}
        >
          Add Expense
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;