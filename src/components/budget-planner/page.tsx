'use client';

import React, { useState } from 'react';
import BudgetReport from './BudgetReport';
import ExpenseAdd from './ExpenseAdd';
import { useBudgetCalculatorDataQuery, useBudgetCalculatorAddIncomeMutation, useBudgetCalculatorAddExpenseMutation } from '@/store/api/toolsApi';
import IncomeAdd from './IncomeAdd';
import Expenses from './Expenses';
import { Expense, Income } from './types';
import Nav from '../common/Nav';
import Footer from '../common/Footer';
import Banner from '../common/Banner';

const categories = [
  { name: "Housing", svg: "/category/housing.svg" },
  { name: "Transportation", svg: "/category/transportation.svg" },
  { name: "Food", svg: "/category/food.svg" },
  { name: "Health Care", svg: "/category/healthcare.svg" },
  { name: "Personal Care", svg: "/category/personalcare.svg" },
  { name: "Entertainment", svg: "/category/entertainment.svg" },
  { name: "Shopping", svg: "/category/shopping.svg" },
  { name: "Education", svg: "/category/education.svg" },
  { name: "Debt Payments", svg: "/category/debt-payment.svg" },
  { name: "Savings", svg: "/category/settings.svg" },
  { name: "Insurance", svg: "/category/insurance.svg" },
  { name: "Gift and Donation", svg: "/category/gift.svg" },
  { name: "Pets", svg: "/category/pets.svg" },
  { name: "Travel", svg: "/category/travel.svg" },
  { name: "Childcare", svg: "/category/childcare.svg" },
  { name: "Professional Expenses", svg: "/category/professional.svg" },
  { name: "Taxes", svg: "/category/taxes.svg" },
  { name: "Others", svg: "/category/others.svg" },
];

export default function Page() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);

  const { data, isLoading, error } = useBudgetCalculatorDataQuery(null);


  React.useEffect(() => {
    if (data) {
      setExpenses(data.expenses || []);
      setIncomes(data.incomes || []);
    }
  }, [data]);

  const [addIncome] = useBudgetCalculatorAddIncomeMutation();
  const [addExpense] = useBudgetCalculatorAddExpenseMutation();

  const handleAddExpense = async (newExpense: Expense) => {
    try {
      await addExpense({...newExpense, target: newExpense.targetAmount, amount:newExpense.expense}).unwrap();
      setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
    } catch (error) {
      console.error("Failed to add expense", error);
    }
  };

  const handleAddIncome = async (newIncome: Income) => {
    try {
      await addIncome({...newIncome, target: newIncome.targetAmount, amount:newIncome.income,category:newIncome.title}).unwrap();
      setIncomes((prevIncomes) => [...prevIncomes, newIncome]);
    } catch (error) {
      console.error("Failed to add income", error);
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div>
      <Nav>

    <div className="home-page">
    <Banner title={<>Budget Calculator</>}
                        description={<>Plan your study abroad budget efficiently</>}
                        imageSrc="/tools/budget-calculator.svg"
                    />
      <div className="flex flex-col lg:flex-row">
        <div className="xl:w-3/4 lg:w-2/3 w-full">
          <BudgetReport  expenses={expenses} incomes={incomes} />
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
      <IncomeAdd incomes={incomes} onAddIncome={handleAddIncome} />
      <Expenses expenses={expenses} setExpenses={setExpenses} categories={categories} />
    </div>
    <Footer/>
      </Nav>

    </div>
  );
}
