import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { Expense, Income } from './types';
import ExpenseModal from './ExpenseModal';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

interface IncomeAddProps {
  incomes: Income[];
  onAddIncome: (newIncome: Income) => void;
  categories: { name: string; svg: string }[];
}

const IncomeAdd: React.FC<IncomeAddProps> = ({ incomes, onAddIncome, categories }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  // Group incomes by category
  const groupedIncomes = incomes.reduce((acc, income) => {
    if (!acc[income.category]) {
      acc[income.category] = { targetAmount: 0, amount: 0 };
    }
    acc[income.category].targetAmount += income.targetAmount;
    acc[income.category].amount += income.amount;
    return acc;
  }, {} as Record<string, { targetAmount: number; amount: number }>);

  const handleConfirm = (entry: Expense | Income) => {
    if (!("category" in entry)) {
      onAddIncome(entry as Income);
    }
  };

  // Calculate total target and total income
  const totalTarget = incomes.reduce((sum, income) => sum + income.targetAmount, 0);
  const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);

  useEffect(() => {
    if (chartRef.current) {
      const chart = echarts.init(chartRef.current);
      const option = {
        tooltip: { trigger: 'item' },
        legend: { top: '5%', left: 'center' },
        series: [
          {
            name: 'Income vs Target',
            type: 'pie',
            radius: ['40%', '70%'],
            itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
            data: [
              { value: totalTarget, name: 'Total Target', itemStyle: { color: '#2596B3' } },
              { value: totalIncome, name: 'Total Income', itemStyle: { color: '#E6E6E6' } },
            ],
          },
        ],
      };
      chart.setOption(option);
      return () => chart.dispose();
    }
  }, [totalTarget, totalIncome]);

  // Define responsive settings for AliceCarousel
  const responsive = {
    0: { items: 1 },
    768: { items: 2 },
  };

  // Map income entries to carousel items
  const carouselItems = Object.keys(groupedIncomes).map((category, index) => {
    const incomeData = groupedIncomes[category];
    const remaining = incomeData.targetAmount - incomeData.amount;

    return (
      <div key={index} className="border border-[#DBE9FF] p-4 max-w-[320px] mx-auto rounded-2xl xl:shadow-[0px_32px_64px_0px_#4479CE29]">
        <div className="flex justify-between mb-14">
          <h3 className="font-bold text-[#3A3A3A] text-2xl">{category || 'Others'}</h3>
        </div>

        <p className="text-[#6B6B6B] text-base py-2">Monthly Target</p>
        <div className="bg-[#F3F3F3] rounded-lg p-2">
          <p className="text-[#02347D] text-base font-bold">₹{incomeData.targetAmount.toFixed(2)}</p>
        </div>
        <p className="text-[#6B6B6B] text-base py-2">Monthly Income</p>
        <div className="bg-[#F3F3F3] rounded-lg p-2">
          <p className="text-[#02347D] text-base font-bold">₹{incomeData.amount.toFixed(2)}</p>
        </div>
      </div>
    );
  });

  return (
    <div className="sm:p-10 p-6">
      <div className="flex flex-col md:flex-row justify-between mb-4 items-start">
        <div className='flex justify-between md:flex-col w-full md:w-auto'>
          <h1 className="sm:text-4xl text-3xl font-bold mb-4">Income</h1>
          <button onClick={() => setModalOpen(true)} className="flex items-center justify-center">
            <span className="text-2xl mx-1 border-2 border-dotted border-gray-400 w-10 h-10 rounded-lg">+</span> Add New
          </button>
        </div>
        <div className="flex items-center">
          <h2 className="sm:text-3xl text-2xl font-bold">
            <span className="text-[#2E9B2B]">₹{totalTarget.toFixed(2)}</span> /
            <span className="text-[#969696]"> ₹{totalIncome.toFixed(2)}</span>
          </h2>
        </div>
      </div>

      {modalOpen && (
        <ExpenseModal
          categories={categories}
          modalType="income"
          onClose={() => setModalOpen(false)}
          onConfirm={(entry) => {
            handleConfirm(entry);
            setModalOpen(false);
          }}
        />
      )}

      <div className="flex flex-col xl:flex-row lg:justify-between justify-center items-center">
        {/* AliceCarousel for tablet and mobile */}
        <div className="xl:hidden w-full h-full">
          <AliceCarousel
            mouseTracking
            items={carouselItems}
            responsive={responsive}
            controlsStrategy="responsive"
          />
        </div>

        {/* Grid layout for desktop */}
        <div className="hidden xl:grid grid-cols-3 gap-7 py-9">
          {carouselItems}
        </div>

        {/* ECharts Pie Chart */}
        <div className="mt-6 w-1/4 flex flex-col justify-center items-center lg:order-last order-first">
          <div ref={chartRef} style={{ width: '250px', height: '300px' }} />
          <h2 className="text-lg font-bold mt-4">Income Progress</h2>
        </div>
      </div>
    </div>
  );
};

export default IncomeAdd;
