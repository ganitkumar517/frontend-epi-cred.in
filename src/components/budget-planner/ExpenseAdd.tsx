import React, { useState, useEffect } from "react";
import ExpenseModal from "./ExpenseModal";
import ExpenseItem from "./ExpenseItem";
import { Expense , Income } from './types';
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';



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
    { name: "Professional Expenses", svg: "/category/proffesional.svg" },
    { name: "Taxes", svg: "/category/taxes.svg" },
    { name: "Others", svg: "/category/others.svg" },
  ];

  interface ExpenseAddProps {
    expenses: Expense[];
    incomes: Income[];
    onAddExpense: (newExpense: Expense) => void;
    onAddIncome: (newIncome: Income) => void;
  }
  
  const ExpenseAdd: React.FC<ExpenseAddProps> = ({ expenses, incomes, onAddExpense }) => {
    const [modalOpen, setModalOpen] = useState(false);
    
  
    const expenseDates = expenses.map(expense => expense.date);
    const incomeDates = incomes.map(income => income.date);

  const renderDateDot = (date: Date) => {
    const dateString = date.toLocaleDateString();
    const isExpenseDate = expenseDates.includes(dateString);
    const isIncomeDate = incomeDates.includes(dateString);

    return (
      <><div className="flex gap-1">

        {isExpenseDate && <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>}
        {isIncomeDate && <div className="w-1.5 h-1.5 rounded-full bg-green-500 "></div>}
      </div>
      </>
    );
  };

  return (
    <div className="p-4">
      <h1 className="text-xl text-[#02347D] font-bold mb-4">Expenses</h1>

      {modalOpen && (
        <ExpenseModal
          categories={categories}
          onClose={() => setModalOpen(false)}
          onConfirm={(newExpense: Expense) => {
            onAddExpense(newExpense);
            setModalOpen(false);
          }}
        />
      )}

      <div className="mb-4 max-h-64 overflow-y-auto flex flex-col gap-4">
        {expenses.map((expense, index) => (
          <ExpenseItem key={index} expense={expense} />
        ))}
      </div>

      <button
        onClick={() => setModalOpen(true)}
        className="flex items-center justify-center pt-3"
      >
        <span className="text-2xl mx-1 border-2 border-dotted border-gray-400 w-10 h-10 rounded-lg">+</span> Add New
      </button>
      <div className="pt-7">
      <Calendar
        tileContent={({ date }) => renderDateDot(date)}
       
      />
     
      </div>
    </div>
  );
};

export default ExpenseAdd;

  