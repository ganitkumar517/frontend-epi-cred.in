import React from "react";
import { Expense } from './types';

interface ExpenseItemProps {
  expense: Expense;
}



const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense }) => {
  return (
    <div className="flex items-center justify-between w-[330px] border-b border-gray-200">
      <div className="flex items-center">
        <span className="text-2xl mr-4">
        {expense.svg && <img src={expense.svg} alt={expense.category} className="w-[48px] h-[48px]" />}
        </span>
        <div>
          <p className="font-bold text-base">{expense.title}</p>
          <p className="text-gray-500 text-xs">{expense.date}</p>
        </div>
      </div>
      <p className="font-bold text-base text-[#6B6B6B]"> ${expense.expense ? expense.expense.toFixed(2) : '0.00'}</p>
    </div>
  );
};

export default ExpenseItem;
