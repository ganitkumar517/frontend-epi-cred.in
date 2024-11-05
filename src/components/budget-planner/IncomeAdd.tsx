import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import { Expense, Income  } from './types';
import ExpenseModal from './ExpenseModal';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

interface IncomeAddProps {
  incomes: Income[];
  onAddIncome: (newIncome: Income) => void;
}

const IncomeAdd: React.FC<IncomeAddProps> = ({ incomes, onAddIncome }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  const handleConfirm = (entry: Expense | Income) => {
    if (!("category" in entry)) {
      onAddIncome(entry as Income);
    }
  };
  

  const totalTarget = incomes.reduce((sum, income) => sum + income.targetAmount, 0);
  const totalIncome = incomes.reduce((sum, income) => sum + income.income, 0);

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

  // AliceCarousel settings
  const responsive = {
    0: { items: 1 }, // 1 item on mobile
    768: { items: 2 }, // 2 items on tablet
  };

  const carouselItems = incomes.map((income, index) => (
    <div className=''>
    <div key={index} className="border border-[#DBE9FF] p-4 py-4 w-[320px] h-[300px] rounded-2xl shadow-[0px_32px_64px_0px_#4479CE29] ">
      <h3 className="font-bold text-[#3A3A3A] text-2xl">{income.title}</h3>
      <p className="text-[#02347D] text-base font-bold">{income.date}</p>
      <p className="text-[#6B6B6B] text-base py-2 pt-14">Monthly Target</p>
      <div className="bg-[#F3F3F3] rounded-lg p-2">
        <p className="text-[#02347D] text-base font-bold">{income.targetAmount}</p>
      </div>
      <p className="text-[#6B6B6B] text-base py-2">Monthly Income</p>
      <div className="bg-[#F3F3F3] rounded-lg p-2">
        <p className="text-[#02347D] text-base font-bold">{income.income}</p>
      </div>
    </div>

    </div>
  ));

  return (
    <div className="p-10">
      <div className="flex justify-between mb-4 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Income</h1>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center justify-center"
          >
            <span className="text-2xl mx-1 border-2 border-dotted border-gray-400 w-10 h-10 rounded-lg">+</span> Add New
          </button>
        </div>
        <div className="flex items-center">
          <h2 className="text-3xl font-bold">
            <span className="text-[#2E9B2B]">{totalTarget}</span> /
            <span className="text-[#969696]"> {totalIncome}</span>
          </h2>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:justify-between justify-center items-center">
      {modalOpen && (
          <ExpenseModal
          categories={[]}
          modalType="income"
          onClose={() => setModalOpen(false)}
          onConfirm={(entry) => {
            handleConfirm(entry);
            setModalOpen(false);
          }}
        />
        )}
        {/* AliceCarousel for tablet and mobile */}
        <div className="lg:hidden w-full h-full"> {/* Hide carousel on large screens */}
          <AliceCarousel
            mouseTracking
            items={carouselItems}
            responsive={responsive}
            controlsStrategy="responsive"
          />
        </div>

        {/* Grid layout for desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-7 py-9  "> {/* Show grid on large screens */}
          {carouselItems}
        </div>

        {/* ECharts Pie Chart */}
        <div className="mt-6 w-1/4 flex flex-col justify-center items-center lg:order-last order-first">
          <div ref={chartRef} style={{ width: '250px', height: '300px' }} />
          <h2 className="text-lg font-bold mb-4">Income Progress</h2>
        </div>
      </div>
    </div>
  );
};

export default IncomeAdd;
