'use client';

import React, { useEffect, useMemo, useState } from "react";
import * as echarts from "echarts";
import TopExpenses from "./TopExpenses";
import ReactECharts from 'echarts-for-react';
import { Expense, Income } from "./types";
import { getMonthOptions } from "./constant";
import Profile from "./Profile";

interface BudgetReportProps {
  expenses: Expense[];
  incomes: Income[];
  setDateFilter: any;
  data: any;
  totalBalances: any;
}

type IncomeExpenseDetails = {
  amount: number;
};

type MonthDetails = {
  income?: Record<string, IncomeExpenseDetails[]>;
  expenses?: Record<string, IncomeExpenseDetails[]>;
};

type YearDetails = {
  months: Record<string, MonthDetails>;
};


const BudgetReport: React.FC<BudgetReportProps> = ({ expenses, incomes, setDateFilter, data, totalBalances }) => {
  const [monthOptions, setMonthOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState('');

  // Define dummy data for initial display
  const dummyExpenses: Expense[] = [
    {
      amount: 0, category: 'Food', month: 'January',
      title: "",
      targetAmount: 0,
      expense: 0
    },
    {
      amount: 0, category: 'Entertainment', month: 'January',
      title: "",
      targetAmount: 0,
      expense: 0
    },
  ];

  const dummyIncomes: Income[] = [
    {
      amount: 0, month: 'January',
      title: "",
      targetAmount: 0,
      income: 0,
      category: ""
    },
    {
      amount: 0, month: 'January',
      title: "",
      targetAmount: 0,
      income: 0,
      category: ""
    },
  ];

  const effectiveExpenses = (expenses.length > 0 ? expenses : dummyExpenses).map((expense) => ({
    ...expense,
    month: expense.month || "Unknown",
  }));
  
  const effectiveIncomes = (incomes.length > 0 ? incomes : dummyIncomes).map((income) => ({
    ...income,
    month: income.month || "Unknown",
  }));

  const totalIncome = effectiveIncomes.reduce((sum, income) => sum + income.amount, 0);
  const totalExpense = effectiveExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  

  const monthlyData = useMemo(() => {
    if (!data || !data.years) return [];
  
    const yearData = data.years as Record<string, YearDetails>;
  
    const flattenedData = Object.entries(yearData).flatMap(([year, yearDetails]) => {
      const months = yearDetails.months;
      return Object.entries(months).map(([month, monthDetails]) => ({
        month: month.charAt(0).toUpperCase() + month.slice(1), 
        income: Object.values(monthDetails.income || {}).flat().reduce((sum, income) => sum + income.amount, 0),
        expense: Object.values(monthDetails.expenses || {}).flat().reduce((sum, expense) => sum + expense.amount, 0),
      }));
    });
  
    return flattenedData;
  }, [data]);

  useEffect(() => {
    const options = getMonthOptions(data);
    setMonthOptions(options);
  }, [data]);

  const barOption = {
    legend: { data: ["Income", "Expense"] },
    tooltip: {},
    xAxis: { type:'category' , data: monthlyData.map((data) => data.month) },
    yAxis: {},
    series: [
      {
        name: "Income",
        type: "bar",
        barWidth: 16,
        itemStyle: {
          borderRadius: [8, 8, 0, 0],
          color: '#91EB8F'
        },
        data: monthlyData.map((data) => data.income)
      },
      {
        name: "Expense",
        type: "bar",
        barWidth: 16,
        itemStyle: {
          color: '#F97878',
          borderRadius: [8, 8, 0, 0],
        },
        data: monthlyData.map((data) => data.expense)
      },
    ],
  };

  console.log("Effective Expenses:", effectiveExpenses);
console.log("Effective Incomes:", effectiveIncomes);

  useEffect(() => {
    const expenseData = effectiveExpenses.reduce((acc, expense) => {
      const existingCategory = acc.find((item) => item.name === expense.category);
      if (existingCategory) {
        existingCategory.value += expense.amount;
      } else {
        acc.push({ value: expense.amount, name: expense.category });
      }
      return acc;
    }, [] as { value: number; name: string }[]);

    const pieChartDom = document.getElementById("pieChart");
    if (pieChartDom) {
      const pieChart = echarts.init(pieChartDom);
      const pieOption = {
        tooltip: { trigger: "item" },
        legend: { show: false, top: "5%", left: "center" },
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
  }, [effectiveExpenses]);

  const handleChange = (e: any) => {
    setSelectedOption(e.target.value);
  };

  useEffect(() => {
    if (monthOptions) {
      setSelectedOption(monthOptions[0]);
    }
  }, [monthOptions]);

  useEffect(() => {
    setDateFilter(selectedOption);
  }, [selectedOption]);

 

  return (
    <div className="lg:bg-[#FEF9FF] sm:p-12 p-4">
      <div className="flex flex-col sm:flex-row sm:gap-0 gap-5 justify-between py-14">
        <div>
          <Profile/>
        </div>
        <div className="flex justify-between flex-col xl:flex-row gap-5">
          <div className="bg-[#E4E4FF] text-center text-[#02347D] p-2 sm:p-3 shadow-[0px_2px_6px_0px_#00008814] rounded-lg">
            <p className="sm:text-4xl text-2xl font-bold">₹ {totalBalances?.prevMonthBalance?.toFixed(2) || '00.00'}</p>
            <p className="sm:text-sm text-xs text-center py-1">Balance before month starts</p>
          </div>
          <div className="bg-[#ECFFEB] text-center text-[#2E9B2B] p-2  sm:p-3 shadow-[0px_2px_6px_0px_#24600F29] rounded-lg">
            <p className="sm:text-4xl text-2xl font-bold">₹ {totalBalances?.totalBalance?.toFixed(2) || '00.00'}</p>
            <p className="sm:text-sm text-xs py-1">Current Balance</p>
          </div>
        </div>
        <form>
          <select
            id="months"
            value={selectedOption}
            onChange={handleChange}
            className="text-[#02347D] text-base max-w-full font-bold rounded-lg p-2.5 shadow-[0px_0px_14px_0px_#00000021]"
          >
            {monthOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </form>
      </div>

      <div className="bg-white rounded-xl sm:p-3 lg:shadow-desktop-only">
        <h1 className="text-xl text-[#02347D] font-bold">Recent Budget Report</h1>
        <div className="flex flex-wrap xl:flex-nowrap items-center pt-6">
          <ReactECharts
            option={barOption}
            style={{ width: '100%', maxWidth: '600px', height: '450px' }}
          />

          <div className="w-full pr-0 md:pr-8 xl:border-l h-full  flex xl:flex-col sm:flex-row flex-col lg:justify-center justify-between items-center">
            <div>
              <p className="text-xl text-[#02347D] font-bold">Expensive Wise Category </p>
              <div id="pieChart" className="w-[250px] h-[250px]"></div>
            </div>
            <div className="flex gap-5 text-center py-2">
              <div className="bg-[#FFECEF] text-[#E86654] p-1 shadow-[0px_16px_32px_0px_#00008814] rounded-lg">
                <p className="text-xl font-bold">₹{totalExpense}</p>
                <p className="text-xs py-1">Expenses</p>
              </div>
              <div className="bg-[#ECFFEB] text-[#61E35F] p-1 shadow-[0px_16px_32px_0px_#24600F29] rounded-lg">
                <p className="text-xl font-bold">₹{totalIncome}</p>
                <p className="text-xs py-1">Income</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TopExpenses expenses={expenses} />
    </div>
  );
};

export default BudgetReport;
