'use client'

import React, { useState } from 'react';
import BudgetReport from './BudgetReport';
import ExpenseAdd from './ExpenseAdd';
import IncomeAdd from './IncomeAdd';
import Expenses from './Expenses';
import { Expense } from './types';
import { Income}  from './types'; 

export default function Page() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);

  // Function to add a new expense
  const handleAddExpense = (newExpense: Expense) => {
    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };

  const handleAddIncome = (newIncome: Income) => {
    setIncomes((prevIncomes) => [...prevIncomes, newIncome]);
  };

  
  return (
      <div className="home-page">
        <div className="flex">
          <div className="w-3/4">
            <BudgetReport expenses={expenses} incomes={incomes}  />
          </div>
          <div className="w-1/4">
            <ExpenseAdd expenses={expenses} onAddExpense={handleAddExpense} incomes={incomes} onAddIncome={handleAddIncome} />
          </div>
        </div>
        {/* Pass incomes and setIncomes as props to IncomeAdd */}
        <IncomeAdd incomes={incomes} onAddIncome={handleAddIncome} />
        <Expenses  />
      </div>
  );
}

