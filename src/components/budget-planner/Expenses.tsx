import React, { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import { Expense, Income } from "./types";
import ExpenseModal from "./ExpenseModal";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

interface ExpenseMonthlyProps {
  expenses: Expense[];
  onAddExpense: (newExpense: Expense) => void;
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  categories: { name: string; svg: string }[];
}

const ExpenseMonthly: React.FC<ExpenseMonthlyProps> = ({ expenses, setExpenses, categories , onAddExpense }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  // Group expenses by category
  const groupedExpenses = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = { targetAmount: 0, amount: 0 };
    }
    acc[expense.category].targetAmount += expense.targetAmount;
    acc[expense.category].amount += expense.amount;
    return acc;
  }, {} as Record<string, { targetAmount: number; amount: number }>);

  const handleConfirm = (entry: Expense | Income) => {
    if ("category" in entry) {
      onAddExpense(entry as Expense);
    }
  };

  const totalTarget = Object.values(groupedExpenses).reduce((total, expense) => total + expense.targetAmount, 0);
  const totalExpensive = Object.values(groupedExpenses).reduce((total, expense) => total + expense.amount, 0);

  useEffect(() => {
    if (chartRef.current) {
      const chart = echarts.init(chartRef.current);
      const option = {
        tooltip: { trigger: "item" },
        legend: { top: "5%", left: "center" },
        series: [
          {
            name: "Target vs Remaining",
            type: "pie",
            radius: ["40%", "70%"],
            itemStyle: { borderRadius: 10, borderColor: "#fff", borderWidth: 2 },

            data: [
              { value: totalTarget, name: 'Total Target', itemStyle: { color: '#E6E6E6' } },
              { value: totalExpensive, name: 'Total Expensive', itemStyle: { color: '#604485' } },
            ],
          },
        ],
      };
      chart.setOption(option);
      return () => chart.dispose();
    }
  }, [expenses]);

  const responsive = {
    0: { items: 1 },
    768: { items: 2 },
    1024: { items: 2 },
  };

  const carouselItems = Object.keys(groupedExpenses).map((category, index) => {
    const expenseData = groupedExpenses[category];
    const categoryIcon = categories.find(cat => cat.name === category)?.svg || "/category/others.svg";
    const remaining = expenseData.targetAmount - expenseData.amount;

    return (
      <div key={index} className="border border-[#DBE9FF] p-4 max-w-[320px]  rounded-2xl xl:shadow-[0px_32px_64px_0px_#4479CE29]">
        <div className="flex justify-between">
          <h3 className="font-bold text-[#3A3A3A] text-2xl">{category || 'Others'}</h3>
          {categoryIcon && <img src={categoryIcon} alt={category} className="w-[64px] h-[64px]" />}
        </div>
        <p className={`text-base font-bold pt-6 ${remaining > 0 ? "text-[#61E35F]" : "text-[#FF0000]"}`}>
          {remaining}
        </p>
        <p className="text-[#6B6B6B] text-base">Remaining</p>
        <p className="text-[#6B6B6B] text-base py-2">Monthly Target</p>
        <div className="bg-[#F3F3F3] rounded-lg p-2">
          <p className="text-[#02347D] text-base font-bold">{expenseData.targetAmount}</p>
        </div>
        <p className="text-[#6B6B6B] text-base py-2">Monthly Expense</p>
        <div className="bg-[#F3F3F3] rounded-lg p-2">
          <p className="text-[#02347D] text-base font-bold">{expenseData.amount}</p>
        </div>
      </div>
    )
  });

  return (
    <div className="sm:p-10 p-6">
      <div className="flex flex-col md:flex-row justify-between mb-4 items-start">
        <div className='flex justify-between md:flex-col w-full md:w-auto'>
          <h1 className="sm:text-4xl text-3xl font-bold mb-4">Expense</h1>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center justify-center mb-5"
          >
            <span className="text-2xl mx-1 border-2 border-dotted border-gray-400 w-10 h-10 pt-1 rounded-lg">+</span>
            Add New
          </button>
        </div>
        <div className="flex items-center">
          <h2 className="sm:text-3xl text-2xl font-bold">
            <span className="text-[#2E9B2B]">₹{totalTarget.toFixed(2)}</span> /
            <span className="text-[#969696]"> ₹{totalExpensive.toFixed(2)}</span>
          </h2>
        </div>

      </div>


      {modalOpen && (
          <ExpenseModal
            categories={categories}
            modalType="expense"
            onClose={() => setModalOpen(false)}
            onConfirm={(entry) => {
              handleConfirm(entry);
              setModalOpen(false);
            }}
          />
        )}

      <div className="flex flex-col xl:flex-row lg:justify-between items-center ">
        {/* AliceCarousel for smaller screens */}
        <div className="xl:hidden w-full">
          <AliceCarousel
            mouseTracking
            items={carouselItems}
            responsive={responsive}
            controlsStrategy="responsive"
          />
        </div>

        {/* Grid layout for large screens */}
        <div className="hidden xl:grid grid-cols-3 gap-9 py-9 ">
          {carouselItems}
        </div>

        {/* ECharts Pie Chart */}
        <div className="mt-6 w-1/4 flex flex-col justify-center items-center lg:order-last order-first">
          <div ref={chartRef} style={{ width: "250px", height: "300px" }} />
          <h2 className="text-lg font-bold mb-4">Expense Progress</h2>
        </div>
      </div>
    </div>
  );
};

export default ExpenseMonthly;
