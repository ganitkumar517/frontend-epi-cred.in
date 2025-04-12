'use client';

import React, { useState, useEffect, useRef } from 'react';
import BudgetReport from './BudgetReport';
import ExpenseAdd from './ExpenseAdd';
import { useBudgetCalculatorDataQuery, useBudgetCalculatorAddIncomeMutation, useBudgetCalculatorAddExpenseMutation } from '@/store/api/toolsApi';
import IncomeAdd from './IncomeAdd';
import Expenses from './Expenses';
import { Expense, Income } from './types';
import Nav from '../common/Nav';
import Footer from '../common/Footer';
import Banner from '../common/Banner';
import { categories, getBalancesByMonthAndYear, getExpensesByMonthAndYear, getIncomeByMonthAndYear } from './constant';
import ToolBanner from '../common/ToolBanner';


export default function Page() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [dateFilter, setDateFilter] = useState<string | undefined>()
  const { data, isLoading, error } = useBudgetCalculatorDataQuery(null);
  const [totalBalances, setTotalBalances] = useState({});

   const internationalSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if token exists in localStorage to determine authentication status
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, []);

  useEffect(() => {
    if (data && dateFilter) {
      const expenses = getExpensesByMonthAndYear(data, dateFilter);
      const income = getIncomeByMonthAndYear(data, dateFilter);
      const balance = getBalancesByMonthAndYear(data, dateFilter);
      setExpenses(expenses);
      setIncomes(income);
      setTotalBalances(balance)
    }
  }, [data, dateFilter]);

  const [addIncome] = useBudgetCalculatorAddIncomeMutation();
  const [addExpense] = useBudgetCalculatorAddExpenseMutation();

  const handleAddExpense = async (newExpense: Expense) => {
    try {
      await addExpense({ ...newExpense, target: newExpense.targetAmount, amount: newExpense.expense }).unwrap();
    } catch (error) {
      console.error("Failed to add expense", error);
    }
  };

  

  const handleAddIncome = async (newIncome: Income) => {
    try {
      await addIncome({ ...newIncome, target: newIncome.targetAmount, amount: newIncome.income, category: newIncome.title }).unwrap();
    } catch (error) {
      console.error("Failed to add income", error);
    }
  };

  if (!isAuthenticated) {
    return (
      <Nav>
        <div className="flex items-center justify-center h-screen bg-gray-100 -mb-10">
          <div className="text-center">
            <h1 className="text-2xl font-semibold">Please Login or Sign Up</h1>
            <p className="mt-4 text-gray-600">You need to be logged in to access the Budget Calculator.</p>
            <button
              className="bg-custom-effect text-white py-3 w-32 rounded-lg font-bold mt-8"
              onClick={() => window.location.href = '/auth'}
            >
              Login / Sign Up
            </button>
          </div>
        </div>
      </Nav>
    );
  }

  if (isLoading) return <div>Loading...</div>;
  return (
    <div>
      <Nav>
        <div className="home-page">
        <ToolBanner
                               title="BUDGET CALCULATOR"
                               listItems={[
                                 "Plan monthly expenses",
                                 "Track savings goals",
                                 "Manage tuition and living costs",
                                 "Stay financially secure abroad",
                               ]}
                               button1Text="Create Budget"
                                rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                 absoluteImageClassName="xl:w-[380px] xl:h-[350px] lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] "
                               rightImageSrc="/refer-earn/banner-pic.png"
                               absoluteImageSrc="/refer-earn/budget.png"
                               onButton1Click={() => {
                                internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                     }}
                               absoluteImageWidth={380}
                               absoluteImageHeight={380}
                             />
          <div ref={internationalSectionRef} className="flex flex-col lg:flex-row">
            <div className="xl:w-3/4 lg:w-2/3 w-full">
              <BudgetReport expenses={expenses} incomes={incomes} setDateFilter={setDateFilter} data={data} totalBalances={totalBalances} />
            </div>
            <div className="xl:w-1/4 lg:w-1/3 w-full">
              <ExpenseAdd
                expenses={expenses}
                onAddExpense={handleAddExpense}
                incomes={incomes}
                onAddIncome={handleAddIncome}
                categories={categories}
              />
            </div>
          </div>
          <IncomeAdd incomes={incomes} onAddIncome={handleAddIncome} categories={categories} />
          <Expenses expenses={expenses} setExpenses={setExpenses} categories={categories}  onAddExpense={handleAddExpense} />
        </div>
        <Footer />
      </Nav>
    </div>
  );
}
