import React, { useState, useEffect, useMemo } from 'react';
import ExpenseList from './Components/ExpenseList';
import ExpenseForm from './Components/ExpenseForm';
import Filter from './Components/Filter';
import './index.css';

function App() {
  // State for the theme
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark-mode');
  
  // State for expenses list
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem('expenses');
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  // State for filtering
  const [filterCategory, setFilterCategory] = useState('all');

  // State to hold the expense currently being edited
  const [expenseToEdit, setExpenseToEdit] = useState(null);

  // Effect to update body class and localStorage when theme changes
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Effect to update localStorage when expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark-mode' ? 'light-mode' : 'dark-mode'));
  };

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };
  
  const handleEdit = (id) => {
    const expense = expenses.find((exp) => exp.id === id);
    setExpenseToEdit(expense);
  };
  
  const updateExpense = (updatedExpense) => {
    setExpenses(
      expenses.map((expense) =>
        expense.id === updatedExpense.id ? updatedExpense : expense
      )
    );
    setExpenseToEdit(null); // Clear the edit state
  };

  const filteredExpenses = useMemo(() => {
    if (filterCategory === 'all') {
      return expenses;
    }
    return expenses.filter((expense) => expense.category === filterCategory);
  }, [expenses, filterCategory]);

  const totalAmount = useMemo(() => {
     return filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [filteredExpenses]);


  return (
    <div className="container">
      <button className="theme-toggle" onClick={toggleTheme}>
        <span id="theme-icon">{theme === 'dark-mode' ? '🌙' : '☀️'}</span>
        <span id="theme-text">{theme === 'dark-mode' ? 'Dark Mode' : 'Light Mode'}</span>
      </button>
      
      <h1>BudgetBee 🐝</h1>

      <ExpenseForm
        onAddExpense={addExpense}
        expenseToEdit={expenseToEdit}
        onUpdateExpense={updateExpense}
      />
      
      <div className="expense-table-wrapper">
        <ExpenseList 
          expenses={filteredExpenses} 
          onDelete={deleteExpense}
          onEdit={handleEdit}
        />
        <div className="total-amount">
          <strong>Total:</strong>
          $<span id="total-amount">{totalAmount.toFixed(2)}</span>
        </div>
      </div>
      
      <Filter 
        filterCategory={filterCategory} 
        onFilterChange={setFilterCategory} 
      />
    </div>
  );
}

export default App;