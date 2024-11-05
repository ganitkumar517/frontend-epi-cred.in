'use client'

import React, { useEffect , useMemo } from "react";
import * as echarts from "echarts";
import TopExpenses from "./TopExpenses";
import { Expense,  Income } from "./types";

interface BudgetReportProps {
  expenses: Expense[];
  incomes: Income[];
  
}

const BudgetReport: React.FC<BudgetReportProps> = ({ expenses, incomes  }) => {

  const totalIncome = incomes.reduce((sum, income) => sum + income.income, 0);
  const totalExpense = expenses.reduce((sum, expense) => sum + expense.expense, 0);
  const initialBalance = totalIncome;
  const currentBalance = totalIncome - totalExpense;

 
  const monthlyData = useMemo(() => {
    const monthMap = incomes.reduce((acc, income) => {
      acc[income.month] = acc[income.month] || [0, 0];
      acc[income.month][0] += income.income;
      return acc;
    }, {} as Record<string, [number, number]>);
  
    expenses.forEach((expense) => {
      monthMap[expense.month] = monthMap[expense.month] || [0, 0];
      monthMap[expense.month][1] += expense.expense;
    });
  
    return Object.entries(monthMap).map(([month, [income, expense]]) => ({
      month,
      income,
      expense,
    }));
  }, [incomes, expenses]);

  useEffect(() => {
    const barChartDom = document.getElementById("barChart");
    if (barChartDom) {
      const barChart = echarts.init(barChartDom);
      const barOption = {
        legend: { data: ["Income", "Expense"] },
        tooltip: {},
        xAxis: { type: "category", data: monthlyData.map((data) => data.month) },
        yAxis: {},
        series: [
          { name: "Income", type: "bar", barWidth: 16,
            itemStyle: {
              borderRadius: [8, 8, 0, 0],
              color: '#91EB8F'
            }, data: monthlyData.map((data) => data.income) },
          { name: "Expense", type: "bar", barWidth: 16,
            itemStyle: {
              color: '#F97878',
              borderRadius: [8, 8, 0, 0], // Rounded corners on top
            }, data: monthlyData.map((data) => data.expense) },
        ],
      };
      barChart.setOption(barOption);
    }
  }, [monthlyData]);
  useEffect(() => {
    // Calculate Pie Chart data from expenses
    const expenseData = expenses.reduce((acc, expense) => {
      const existingCategory = acc.find((item) => item.name === expense.category);
      if (existingCategory) {
        existingCategory.value += expense.expense;
      } else {
        acc.push({ value: expense.expense, name: expense.category });
      }
      return acc;
    }, [] as { value: number; name: string }[]);

    // Update Pie Chart
    const pieChartDom = document.getElementById("pieChart");
    if (pieChartDom) {
      const pieChart = echarts.init(pieChartDom);
      const pieOption = {
        tooltip: { trigger: "item" },
        legend: { show: false , top: "5%", left: "center" },
        series: [
          {
            name: "Expense Categories",
            type: "pie",
            radius: ["40%", "70%"],
            avoidLabelOverlap: false,
            label: { show: false, position: "center" },
            emphasis: {
              label: { show: true, fontSize: 20, fontWeight: "bold" },
            },
            labelLine: { show: false },
            data: expenseData,
          },
        ],
      };
      pieChart.setOption(pieOption);
    }
  }, [expenses]);

  return (
    <div className="lg:bg-[#FEF9FF] sm:p-12 p-4">
      <div className="flex justify-center items-center">
        <div className="flex gap-5">
          <div className="bg-[#E4E4FF] text-[#02347D] p-3 shadow-[0px_16px_32px_0px_#00008814] rounded-lg">
            <p className="sm:text-4xl text-2xl font-bold">₹ {initialBalance.toFixed(2)}</p>
            <p className="text-sm text-center py-1">Balance before month starts</p>
          </div>
          <div className="bg-[#ECFFEB] text-center text-[#2E9B2B] p-3 shadow-[0px_16px_32px_0px_#24600F29] rounded-lg">
            <p className="sm:text-4xl text-2xl font-bold">₹ {currentBalance.toFixed(2)}</p>
            <p className="text-sm  py-1">Current Balance</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-between py-14">
        <div>
          <p className="text-3xl font-bold">
            Hi <span className="text-gradient">Rahul</span>
          </p>
          <p className="text-[#969696] text-base sm:py-1 py-3">
            Welcome to the ultimate budget calculator
          </p>
        </div>
        <form >
          <select
            id="months"
            className="text-[#02347D] text-base font-bold rounded-lg p-2.5 shadow-[0px_0px_14px_0px_#00000021]"
          >
            <option selected>August 2024</option>
            <option value="September">September 2024</option>
            <option value="October">October 2024</option>
            <option value="November">November 2024</option>
            <option value="December">December 2024</option>
          </select>
        </form>
      </div>
     
      <div
        
        className="bg-white flex flex-wrap xl:flex-nowrap items-center rounded-xl sm:p-3 custom-shadow "
      >
        <div 
    id="barChart" 
    className="  w-[450px] h-[450px] pt-6"
  ></div>

        <div className="border-l border-gray-300 h-full pl-1 hidden xl:block"></div>
        <div className="w-full pr-8 flex xl:flex-col sm:flex-row flex-col lg:justify-center justify-between items-center">
          <div
            id="pieChart"
            className="w-[250px] h-[250px] " 
          ></div>
          <div className="flex gap-5 text-center py-2">
            <div className="bg-[#FFECEF] text-[#E86654] p-1 shadow-[0px_16px_32px_0px_#00008814] rounded-lg">
              <p className="text-xl font-bold">₹{totalExpense} </p>
              <p className="text-xs py-1">Expenses</p>
            </div>
            <div className="bg-[#ECFFEB] text-[#61E35F] p-1 shadow-[0px_16px_32px_0px_#24600F29] rounded-lg">
              <p className="text-xl font-bold">₹{totalIncome} </p>
              <p className="text-xs py-1">Income</p>
            </div>

        </div>
        </div>
      </div>
     

      <TopExpenses expenses={expenses} />
    </div>
  );
};

export default BudgetReport;
