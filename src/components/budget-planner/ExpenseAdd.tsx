import React, { useState } from "react";
import ExpenseModal from "./ExpenseModal";
import ExpenseItem from "./ExpenseItem";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { Expense, Income } from './types';
import dayjs from "dayjs";
import Profile from "./Profile";

interface ExpenseAddProps {
  expenses: Expense[];
  incomes: Income[];
  onAddExpense: (newExpense: Expense) => void;
  onAddIncome: (newIncome: Income) => void;
  categories: { name: string; svg: string }[];
}

const ExpenseAdd: React.FC<ExpenseAddProps> = ({ expenses, incomes, onAddExpense, categories }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const expenseDates = expenses.map((expense: any) => new Date(expense.date).toISOString().split('T')[0]); // "YYYY-MM-DD"
  const incomeDates = incomes.map((income: any) => new Date(income.date).toISOString().split('T')[0]); // "YYYY-MM-DD"

  const handleConfirm = (entry: Expense | Income) => {
    if ("category" in entry) {
      onAddExpense(entry as Expense);
    }
  };

 

  const renderDateDot = (date: Date) => {
    const dateString = dayjs(date).format('YYYY-MM-DD'); // Convert to "YYYY-MM-DD"
    const isExpenseDate = expenseDates.includes(dateString);
    const isIncomeDate = incomeDates.includes(dateString);

    return (
      <div className="flex gap-1">
        {isExpenseDate && <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>}
        {isIncomeDate && <div className="w-1.5 h-1.5 rounded-full bg-green-500 "></div>}
      </div>
    );
  };

  return (
    <div className="p-6 flex lg:flex-col sm:flex-row flex-col justify-between ">
      <div>
        <h1 className="text-xl text-[#02347D] font-bold mb-4">Daily Expenses</h1>

        {modalOpen && (
          <ExpenseModal
            categories={categories}
            modalType="expense"
            onClose={() => setModalOpen(false)}
            onConfirm={(entry) => {
              handleConfirm(entry);
              setModalOpen(false);
            }}
          />
        )}

        <div className="mb-4 max-h-64 overflow-y-auto flex flex-col gap-4 sm:w-[350px] lg:w-full">
          {expenses.map((expense, index) => (
            <ExpenseItem key={index} expense={expense} />
          ))}
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center justify-center pt-3"
        >
          <span className="text-2xl mx-1 border-2 border-dotted border-gray-400 w-10 h-10 pt-1 rounded-lg">+</span> Add New
        </button>

      </div>

      <div className="lg:pt-7 sm:pt-0 pt-4">
        <h1 className="text-xl text-[#02347D] font-bold mb-4">Calendar</h1>
        <Calendar tileContent={({ date }) => renderDateDot(date)} />
      </div>
    </div>
  );
};

export default ExpenseAdd;
