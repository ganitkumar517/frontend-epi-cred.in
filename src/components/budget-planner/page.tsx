'use client'

import React, { useState } from 'react';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import Banner from '../../components/common/Banner';
import BudgetReport from './BudgetReport';
import ExpenseAdd from './ExpenseAdd';
import IncomeAdd from './IncomeAdd';
import Expenses from './Expenses';
import { Expense } from './types';


export default function Page() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  

  // Function to add a new expense
  const handleAddExpense = (newExpense: Expense) => {
    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };

  return (
      <div className="home-page">
        <div className="flex">
          <div className="w-3/4">
            <BudgetReport expenses={expenses} />
          </div>
          <div className="w-1/4">
           
          <ExpenseAdd expenses={expenses} onAddExpense={handleAddExpense} />
          </div>
        </div>
        <IncomeAdd/>
        <Expenses/>
      </div>
     
  );
}
