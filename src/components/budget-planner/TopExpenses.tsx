import React from 'react';
import { Expense } from './types'; // Adjust import if needed

interface TopExpensesProps {
  expenses: Expense[];
}

const TopExpenses: React.FC<TopExpensesProps> = ({ expenses }) => {
  
  const topExpenses = [...expenses]
    .sort((a, b) => (b.amount ?? 0) - (a.amount ?? 0))
    .slice(0, 5);


  return (
    <div className=" pt-9 ">
    <h2 className="text-xl font-bold text-[#02347D] mb-4">Categories with Biggest Expenses </h2>
    {topExpenses.length === 0 ? (
      <p className="text-gray-500">No expenses to display</p>
    ) : (
      <ul className='flex gap-9 ' >
        {topExpenses.map((expense, index) => (
          <li
            key={index}
            className=" p-2 rounded-lg border w-[160px] h-[160px] border-[#DBE9FF] bg-white shadow-[0px_16px_32px_0px_#4479CE29]"
          >
              <p className="text-gray-500 text-xs flex justify-end ">{expense.category}</p>
           
            <div className="flex flex-col items-center gap-2 py-1">
              {expense.svg && (
                <img src={expense.svg} alt={expense.category} className="w-[60px] h-[60px]" />
              )}
            </div>
                <p className="font-bold text-lg text-[#969696]">{expense.title}</p>
            <p className="font-bold text-xl text-[#3A3A3A]">
            ${expense.amount ? expense.amount.toFixed(2) : '0.00'}
            </p>
          </li>
        ))}
      </ul>
    )}
  </div>
  );
}

export default TopExpenses;
