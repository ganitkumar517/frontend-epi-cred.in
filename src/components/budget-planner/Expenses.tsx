import React, { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import { Expense, Income } from "./types";
import ExpenseModal from "./ExpenseModal";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

interface ExpenseMonthlyProps {
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  categories: { name: string; svg: string }[];
}

const ExpenseMonthly: React.FC<ExpenseMonthlyProps> = ({ expenses, setExpenses,  categories }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  const totalTarget = expenses.reduce((sum, expense) => sum + expense.targetAmount, 0);
  const totalIncome = expenses.reduce((sum, expense) => sum + expense.expense, 0);
  const remaining = totalTarget - totalIncome;

  const handleAddExpenseMonthly = (newExpense: Expense , entry: Expense | Income) => {
    setExpenses([...expenses, newExpense]);
    setModalOpen(false);
  };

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
              { value: totalIncome, name: "Expense", itemStyle: { color: "#604485" } },
              { value: remaining, name: "Remaining", itemStyle: { color: "#E6E6E6" } },
            ],
          },
        ],
      };
      chart.setOption(option);
      return () => chart.dispose();
    }
  }, [totalTarget, remaining]);

  const responsive = {
    0: { items: 1 },
    768: { items: 2 },
  };

  const carouselItems = expenses.map((expense, index) => (
    <div key={index} className="border border-[#DBE9FF] p-4 w-[320px] h-[300px] rounded-2xl shadow-[0px_32px_64px_0px_#4479CE29]">
      <div className="flex justify-between">
        <h3 className="font-bold text-[#3A3A3A] text-2xl">{expense.category}</h3>
        {expense.svg && (
          <img src={expense.svg} alt={expense.category} className="w-[64px] h-[64px]" />
        )}
      </div>
      <p className={`text-base font-bold pt-6 ${remaining > 0 ? "text-[#61E35F]" : "text-[#FF0000]"}`}>
        {remaining}
      </p>
      <p className="text-[#6B6B6B] text-base">Remaining</p>
      <p className="text-[#6B6B6B] text-base py-2">Monthly Target</p>
      <div className="bg-[#F3F3F3] rounded-lg p-2">
        <p className="text-[#02347D] text-base font-bold">{expense.targetAmount}</p>
      </div>
      <p className="text-[#6B6B6B] text-base py-2">Monthly Expense</p>
      <div className="bg-[#F3F3F3] rounded-lg p-2">
        <p className="text-[#02347D] text-base font-bold">{expense.expense}</p>
      </div>
    </div>
  ));

  return (
    <div className="p-10">
      <div className="flex justify-between mb-4 items-center">
        <h1 className="text-4xl font-bold mb-4">Expense</h1>
        <div className="flex items-center">
          <h2 className="text-3xl font-bold">
            <span className="text-[#2E9B2B]">{totalTarget}</span> /
            <span className="text-[#969696]"> {totalIncome}</span>
          </h2>
        </div>
      </div>

      <button
        onClick={() => setModalOpen(true)}
        className="flex items-center justify-center mb-5"
      >
        <span className="text-2xl mx-1 border-2 border-dotted border-gray-400 w-10 h-10 rounded-lg">+</span>
        Add New
      </button>

      {modalOpen && (
        <ExpenseModal
          categories={categories}
          modalType="expense"
          onClose={() => setModalOpen(false)}
          onConfirm={(entry) => handleAddExpenseMonthly(entry as Expense, entry)}
        />
      )}

      <div className="flex flex-col lg:flex-row lg:justify-between items-center">
        {/* AliceCarousel for smaller screens */}
        <div className="lg:hidden w-full">
          <AliceCarousel
            mouseTracking
            items={carouselItems}
            responsive={responsive}
            controlsStrategy="responsive"
          />
        </div>

        {/* Grid layout for large screens */}
        <div className="hidden lg:grid grid-cols-3 gap-9 py-9">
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
