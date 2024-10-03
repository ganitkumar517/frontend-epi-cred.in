import React from 'react';

const expenses = [
  {
    percentage: '100%',
    color: '#FFC727',
    title: 'TUITION FEES',
    description: 'Includes all the amount of the tuition fees.',
  },
  {
    percentage: '100%',
    color: '#FF6752',
    title: 'ACCOMMODATION COST',
    description: 'As long as it does not exceed 20% of tuition fees.',
  },
  {
    percentage: '100%',
    color: '#68C877',
    title: 'ACADEMIC SUPPLIES',
    description: 'Cost of purchasing of academic supplies, equipment, and books.',
  },
  {
    percentage: '100%',
    color: '#E86EB7',
    title: 'EXAM & LIBRARY FEES',
    description: 'Examination, test, and library fees.',
  },
  {
    percentage: '100%',
    color: '#03A39C',
    title: 'TRAVEL COST',
    description: 'Includes travel expenses like flight tickets, study tours, etc.',
  },
];

const Expenses = () => {
  return (
    <div className='flex flex-col justify-center items-center space-y-8 sm:space-y-10 mt-10 sm:mt-20 px-4'>
      <h1 className='text-2xl sm:text-3xl font-bold text-black text-center'>
        Expenses Covered Under Education Loans
      </h1>
      <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mt-10 sm:mt-20 text-center'>
        {expenses.map((expense, index) => (
          <div key={index} className='flex flex-col justify-center items-center space-y-3'>
            <h1 className='text-4xl sm:text-5xl font-bold' style={{ color: expense.color }}>
              {expense.percentage}
            </h1>
            <p className='font-bold text-sm sm:text-base h-12'>{expense.title}</p>
            <p className='text-xs sm:text-sm max-w-[200px]'>{expense.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Expenses;
