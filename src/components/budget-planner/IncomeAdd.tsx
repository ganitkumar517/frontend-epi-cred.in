import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import IncomeModal from './IncomeModal';

interface Income {
  title: string;
  target: number;
  income: number;
}

const IncomeAdd = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const chartRef = useRef<HTMLDivElement>(null);

  const handleAddIncome = (newIncome: Income) => {
    setIncomes([...incomes, newIncome]);
    setModalOpen(false);
  };

  // Calculate total target and total income
  const totalTarget = incomes.reduce((sum, income) => sum + income.target, 0);
  const totalIncome = incomes.reduce((sum, income) => sum + income.income, 0);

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
            name: 'Income vs Target',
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
              { value: totalTarget, name: 'Total Target',  itemStyle: { color: '#2596B3' } },
              { value: totalIncome, name: 'Total Income', itemStyle: { color: '#E6E6E6' }},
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
  }, [totalTarget, totalIncome]);

  return (
    <div className="p-4 flex ">
        <div className='w-3/4'>
      <div className="flex justify-between mb-4 items-center">
      <h1 className="text-4xl font-bold mb-4">Income</h1>
        <div className="flex items-center">
          <h2 className="text-3xl font-bold">
           <span className='text-[#2E9B2B]'>{totalTarget}</span> /<span className='text-[#969696]'> {totalIncome}</span>
          </h2>
        </div>
      </div>

      {/* Add New Button */}

      {/* Modal for adding new income */}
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
      {/* Total Target / Income Display */}

      {/* Grid for income cards */}
      <div className="grid grid-cols-3 gap-4 py-5">
        {incomes.map((income, index) => (
          <div key={index} className="border border-[#DBE9FF] p-4 w-[320px] h-[300px]  rounded-2xl shadow-[0px_32px_64px_0px_#4479CE29]">
            <h3 className="font-bold text-[#3A3A3A] text-2xl">{income.title}</h3>
            <p className='text-[#6B6B6B] text-base py-2 pt-14'>Monthly Target</p>
            <div className='bg-[#F3F3F3] rounded-lg p-2'>
            <p  className='text-[#02347D] text-base font-bold'>{income.target}</p>
            </div>
            <p  className='text-[#6B6B6B] text-base py-2'>Monthly Income</p>
            <div className='bg-[#F3F3F3] rounded-lg p-2'>
            <p  className='text-[#02347D] text-base font-bold'>{income.income}</p>
            </div>
          </div>


        ))}
      </div>

        </div>

      {/* ECharts Pie Chart */}
      <div className="mt-6 w-1/4 flex flex-col justify-center items-center">
        <div ref={chartRef} style={{ width: '250px', height: '300px' }} />
        <h2 className="text-lg font-bold mb-4">Income Progress</h2>
      </div>
    </div>
  );
};

export default IncomeAdd;

