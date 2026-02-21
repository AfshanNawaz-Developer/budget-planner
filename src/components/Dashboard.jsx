import React from 'react';
import BalanceCard from './BalanceCard';
import MonthlySummary from './MonthlySummary';

function Dashboard({ incomes, expenses }) {
  const totalIncome = incomes.reduce((sum, inc) => sum + Number(inc.amount), 0);
  const totalExpenses = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  const balance = totalIncome - totalExpenses;
  const savings = balance > 0 ? balance : 0;

  const dashboardStyle = {
    padding: '2rem 0'
  };

  const cardsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginTop: '1rem'
  };

  const titleStyle = {
    color: '#212121',
    fontSize: '1.8rem',
    marginBottom: '1rem'
  };

  return (
    <div style={dashboardStyle}>
      <h2 style={titleStyle}>Dashboard</h2>
      <div style={cardsStyle}>
        <BalanceCard 
          title="Total Income" 
          amount={totalIncome} 
          color="#4CAF50" 
        />
        <BalanceCard 
          title="Total Expenses" 
          amount={totalExpenses} 
          color="#FF5722" 
        />
        <BalanceCard 
          title="Current Balance" 
          amount={balance} 
          color="#2196F3" 
        />
        <BalanceCard 
          title="Savings" 
          amount={savings} 
          color="#4CAF50" 
        />
      </div>
      <MonthlySummary incomes={incomes} expenses={expenses} />
    </div>
  );
}

export default Dashboard;