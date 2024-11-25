import React from "react";
import { Expense } from './types';
import dayjs from "dayjs";
import { categories } from "./constant";

interface ExpenseItemProps {
  expense: Expense;
}



const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense }) => {
  const categoryIcon = categories.find(cat => cat.name === expense.category)?.svg || "/category/others.svg";
  return (
    <div className="flex items-center justify-between max-w-full border-b border-gray-200">
      <div className="flex items-center">
        <span className="text-2xl mr-4">
          {categoryIcon && <img src={categoryIcon} alt={expense.category} className="w-[48px] h-[48px]" />}
        </span>
        <div>
          <p className="font-bold text-base">{expense.title}</p>
          <p className="text-gray-500 text-xs">{dayjs(expense.date).format('D MMMM, YYYY')}</p>
        </div>
      </div>
      <p className="font-bold text-base text-[#6B6B6B]"> ₹{expense.amount ? expense.amount.toFixed(2) : '0.00'}</p>
    </div>
  );
};

export default ExpenseItem;
