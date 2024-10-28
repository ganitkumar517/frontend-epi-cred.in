import React, { useState, useEffect } from "react";
import ExpenseModal from "./ExpenseModal";
import ExpenseItem from "./ExpenseItem";
import { Expense } from './types';
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import DateCalendarWithHighlight from "./DateCalendarWithHighlight";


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
    onAddExpense: (newExpense: Expense) => void;
  }
  
  const ExpenseAdd: React.FC<ExpenseAddProps> = ({ expenses, onAddExpense }) => {
    const [modalOpen, setModalOpen] = useState(false);
    
  
    return (
      <div className="p-4">
        <h1 className="text-xl text-[#02347D] font-bold mb-4">Expenses</h1>
  
        {modalOpen && (
          <ExpenseModal
            categories={categories}
            onClose={() => setModalOpen(false)}
            onConfirm={(newExpense: Expense) => {
              console.log("New expense added:", newExpense); // Debug log for new expense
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

       <DateCalendarWithHighlight/>
       </div>

      </div>
    );
  };
  
  export default ExpenseAdd;

  