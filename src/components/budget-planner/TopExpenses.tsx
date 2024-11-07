import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { Expense } from './types';
import { categories } from './constant';

interface TopExpensesProps {
  expenses: Expense[];
}

const TopExpenses: React.FC<TopExpensesProps> = ({ expenses }) => {
  // Sort expenses by amount (descending) and take the top 5
  const topExpenses = [...expenses]
    .sort((a, b) => (b.amount ?? 0) - (a.amount ?? 0))
    .slice(0, 5);

  // Map each item to a carousel slide
  const items = topExpenses.map((expense, index) => {
    const categoryIcon = categories.find(cat => cat.name === expense.category)?.svg || "/category/others.svg";

    return (
      <div
        key={index}
        className="p-2 rounded-lg border w-[160px] h-[160px] border-[#DBE9FF] bg-white shadow-[0px_16px_32px_0px_#4479CE29]"
      >
        <p className="text-gray-500 text-xs flex justify-end">{expense.category || 'Others'}</p>
        <div className="flex flex-col items-center gap-2 py-1">
          {categoryIcon && <img src={categoryIcon} alt={expense.category} className="w-[60px] h-[60px]" />}
        </div>
        <p className="font-bold text-lg text-[#969696]">{expense.title}</p>
        <p className="font-bold text-xl text-[#3A3A3A]">
          ₹{expense.amount ? expense.amount.toFixed(2) : '0.00'}
        </p>
      </div>
    );
  });

  // Check if there are more than two expenses to enable carousel on mobile
  const shouldEnableCarousel = topExpenses.length > 2;

  return (
    <div className="pt-9">
      <h2 className="text-xl font-bold text-[#02347D] mb-4">Categories with Biggest Expenses</h2>
      {topExpenses.length === 0 ? (
        <p className="text-gray-500">No expenses to display</p>
      ) : (
        <div className="block sm:hidden"> {/* Mobile Carousel */}
          {shouldEnableCarousel ? (
            <AliceCarousel
              items={items}
              responsive={{
                0: { items: 1 },
                600: { items: 2 },
              }}
              controlsStrategy="responsive"
              disableDotsControls={false}
              disableButtonsControls={false}
              infinite
              autoPlay
              autoPlayInterval={2000}
              animationDuration={800}
            />
          ) : (
            items
          )}
        </div>
      )}

      {/* Tablet and Desktop Layout */}
      <div className="hidden sm:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {items.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>
    </div>
  );
};

export default TopExpenses;
