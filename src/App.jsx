import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import IncomeForm from './components/IncomeForm';
import IncomeList from './components/IncomeList';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import { supabase } from './components/supabaseClient';

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchData(session.user.id);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchData(session.user.id);
      } else {
        setIncomes([]);
        setExpenses([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchData = async (userId) => {
    try {
      // Fetch incomes
      const { data: incomeData, error: incomeError } = await supabase
        .from('incomes')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false });
      
      if (incomeError) throw incomeError;
      if (incomeData) setIncomes(incomeData);

      // Fetch expenses
      const { data: expenseData, error: expenseError } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false });
      
      if (expenseError) throw expenseError;
      if (expenseData) setExpenses(expenseData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  // ✅ FIXED: Income Add - without created_at
  const addIncome = async (income) => {
    try {
      console.log('Adding income:', income);
      
      const { data, error } = await supabase
        .from('incomes')
        .insert([{ 
          user_id: user.id,
          amount: Number(income.amount),
          source: income.source,
          date: income.date
          // ❌ created_at hata diya - database auto set karega
        }])
        .select();
      
      if (error) {
        console.error('Error adding income:', error);
        alert('Error: ' + error.message);
      } else if (data && data.length > 0) {
        console.log('Income added:', data[0]);
        setIncomes([data[0], ...incomes]);
      }
    } catch (err) {
      console.error('Exception:', err);
      alert('Failed to add income: ' + err.message);
    }
  };

  // ✅ FIXED: Expense Add - without created_at
  const addExpense = async (expense) => {
    try {
      console.log('Adding expense:', expense);
      
      const { data, error } = await supabase
        .from('expenses')
        .insert([{ 
          user_id: user.id,
          amount: Number(expense.amount),
          category: expense.category,
          description: expense.description || '',
          date: expense.date
          // ❌ created_at hata diya - database auto set karega
        }])
        .select();
      
      if (error) {
        console.error('Error adding expense:', error);
        alert('Error: ' + error.message);
      } else if (data && data.length > 0) {
        console.log('Expense added:', data[0]);
        setExpenses([data[0], ...expenses]);
      }
    } catch (err) {
      console.error('Exception:', err);
      alert('Failed to add expense: ' + err.message);
    }
  };

  const deleteIncome = async (id) => {
    try {
      const { error } = await supabase
        .from('incomes')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Error deleting income:', error);
        alert('Error: ' + error.message);
      } else {
        setIncomes(incomes.filter(inc => inc.id !== id));
      }
    } catch (err) {
      console.error('Exception:', err);
      alert('Failed to delete income: ' + err.message);
    }
  };

  const deleteExpense = async (id) => {
    try {
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Error deleting expense:', error);
        alert('Error: ' + error.message);
      } else {
        setExpenses(expenses.filter(exp => exp.id !== id));
      }
    } catch (err) {
      console.error('Exception:', err);
      alert('Failed to delete expense: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!user) {
    return (
      <div>
        <Header />
        <div className="auth-container">
          {showLogin ? (
            <Login onToggle={() => setShowLogin(false)} />
          ) : (
            <Signup onToggle={() => setShowLogin(true)} />
          )}
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header user={user} onLogout={handleLogout} />
      <div className="container">
        <Dashboard incomes={incomes} expenses={expenses} />
        
        <div className="forms-section">
          <IncomeForm onAdd={addIncome} />
          <ExpenseForm onAdd={addExpense} />
        </div>

        <div className="lists-section">
          <IncomeList incomes={incomes} onDelete={deleteIncome} />
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;