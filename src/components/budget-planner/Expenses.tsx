import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import IncomeModal from './IncomeModal';

interface Income {
  title: string;
  target: number;
  income: number;
}

const Expense = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const chartRef = useRef<HTMLDivElement>(null);

  const handleAddIncome = (newIncome: Income) => {
    setIncomes([...incomes, newIncome]);
    setModalOpen(false);
  };

  // Calculate total target and remaining (target - expense)
  const totalTarget = incomes.reduce((sum, income) => sum + income.target, 0);
  const totalIncome = incomes.reduce((sum, income) => sum + income.income, 0);
  const remaining = totalTarget - totalIncome;

  // ECharts configuration
  useEffect(() => {
    if (chartRef.current) {
      const chart = echarts.init(chartRef.current);
      const option = {
        tooltip: {
          trigger: 'item',
        },
        legend: {
          top: '5%',
          left: 'center',
        },
        series: [
          {
            name: 'Target vs Remaining',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2,
            },
            label: {
              show: false,
              position: 'center',
            },
            emphasis: {
              label: {
                show: false,
                fontSize: 20,
                fontWeight: 'bold',
              },
            },
            labelLine: {
              show: false,
            },
            data: [
              { value: totalIncome, name: 'Expense', itemStyle: { color: '#604485' } }, // Expense in purple
              { value: remaining, name: 'Remaining', itemStyle: { color: '#E6E6E6' } }, // Remaining in grey
            ],
          },
        ],
      };

      chart.setOption(option);

      // Cleanup on unmount
      return () => {
        chart.dispose();
      };
    }
  }, [totalTarget, remaining]);

  return (
    <div className="p-4 flex">
      <div className="w-3/4">
        <div className="flex justify-between mb-4 items-center">
          <h1 className="text-4xl font-bold mb-4">Expense</h1>
          <div className="flex items-center">
            <h2 className="text-3xl font-bold">
              <span className="text-[#2E9B2B]">{totalTarget}</span> / 
              <span className="text-[#969696]"> {totalIncome}</span> 
            </h2>
          </div>
        </div>

        {/* Add New Button */}
        {modalOpen && (
          <IncomeModal
            onClose={() => setModalOpen(false)}
            onConfirm={handleAddIncome}
          />
        )}
        <button
          onClick={() => setModalOpen(true)}
          className=" flex items-center justify-center "
        >
          <span className="text-2xl mx-1 border-2 border-dotted border-gray-400 w-10 h-10 rounded-lg">+</span> Add New
        </button>

        {/* Grid for expense cards */}
        <div className="grid grid-cols-3 gap-4 py-5">
          {incomes.map((income, index) => (
            <div
              key={index}
              className="border border-[#DBE9FF] p-4 w-[320px] h-[300px] rounded-2xl shadow-[0px_32px_64px_0px_#4479CE29]"
            >
              <h3 className="font-bold text-[#3A3A3A] text-2xl">{income.title}</h3>
             
                <p className={`text-base font-bold pt-6 ${income.target - income.income > 0 ? 'text-[#61E35F]' : 'text-[#FF0000]'}`}>
                  {income.target - income.income}
                </p>
              <p className=" text-base  text-[#61E35F] ">Remaining</p>
             
              <p className="text-[#6B6B6B] text-base py-2 ">Monthly Target</p>
              <div className="bg-[#F3F3F3] rounded-lg p-2">
                <p className="text-[#02347D] text-base font-bold">{income.target}</p>
              </div>
              <p className="text-[#6B6B6B] text-base py-2">Monthly Expense</p>
              <div className="bg-[#F3F3F3] rounded-lg p-2">
                <p className="text-[#02347D] text-base font-bold">{income.income}</p>
              </div>
              {/* Remaining amount */}
            </div>
          ))}
        </div>
      </div>

      {/* ECharts Pie Chart */}
      <div className="mt-6 w-1/4  flex flex-col justify-center items-center">
        <div ref={chartRef} style={{ width: '250px', height: '300px' }} />
        <h2 className="text-lg font-bold mb-4">Expense Progress</h2>
      </div>
    </div>
  );
};

export default Expense;
