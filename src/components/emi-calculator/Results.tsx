'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import ClaimFormDialog from '@/components/explore-more/ClaimFormDialog';

interface ResultsProps {
  emiResult: {
    emi: number;
    totalInterest: number;
    totalPayment: number;
    loanTenure: number; // in years
  };
  type: 'emi' | 'interest';
}

const Results: React.FC<ResultsProps> = ({ emiResult, type }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  // Function to format numbers in 'k', 'L', 'Cr' format
  const formatAmount = (value: number) => {
    if (value >= 10000000) {
      return `${(value / 10000000).toFixed(1)} Cr`; // For crore
    } else if (value >= 100000) {
      return `${(value / 100000).toFixed(1)} L`; // For lakh
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k`; // For thousands
    } else {
      return value.toString(); // If less than 1000, show the number as is
    }
  };

  useEffect(() => {
    const chartDom = chartRef.current!;
    const myChart = echarts.init(chartDom);
    const { emi, totalPayment, loanTenure } = emiResult;
    // Calculate pending amounts for each year
    const pendingAmounts = Array.from({ length: loanTenure + 1 }, (_, year) => {
      if (year === 0) return totalPayment; // Year 0: Total Payment
      return Math.max(totalPayment - emi * 12 * year, 0); // Subtract annual EMI
    });

    const years = Array.from({ length: loanTenure + 1 }, (_, i) => i); // [0, 1, 2, ...]

    const option: echarts.EChartsOption = {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const [data] = params;
          return `<strong>${data.axisValue} Year</strong><br>Pending Amount:  ₹ ${Math.round(data.data).toLocaleString('en-IN')}`;
        },
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: years,
        name: 'Year-wise Pending Amount',
        nameLocation: 'middle',
        nameGap: 25,
        axisLabel: {
          fontSize: 14,
        },
      },
      yAxis: {
        type: 'value',
        name: '',
        nameLocation: 'middle',
        nameGap: 45,
        axisLabel: {
          fontSize: 14,
          formatter: (value: number) => `₹ ${formatAmount(value)}`,
        },
      },
      series: [
        {
          name: 'Pending Amount',
          type: 'line',
          smooth: true,
          data: pendingAmounts,
          lineStyle: {
            color: '#4479CE',
            width: 3,
          },
          itemStyle: {
            color: '#DA00FF',
          },
          areaStyle: {
            color: 'rgba(218, 0, 255, 0.1)',
          },
        },
      ],
    };

    const resizeChart = () => {
      myChart.resize();
    };

    myChart.setOption(option);

    window.addEventListener('resize', resizeChart);

    return () => {
      myChart.dispose();
      window.removeEventListener('resize', resizeChart);
    };
  }, [emiResult]);
  const [isFormFilled, setIsFormFilled] = useState(false);

  useEffect(() => {
    const isLeadFormFilled = localStorage.getItem("leadForm");
    const isLoggedIn = localStorage.getItem("token"); // or "isLoggedIn", depending on your implementation
    if (isLeadFormFilled || isLoggedIn) {
      setIsFormFilled(true);
    }
  }, []);
  

  const [isDialogOpen, setDialogOpen] = React.useState(false);

  const handleButtonClick = () => {
    setDialogOpen(true);
  };

  const handleFormClose = (formSubmitted: boolean) => {
    setDialogOpen(false);
    if (formSubmitted) {
      setIsFormFilled(true);
    }
  };


  return (
    <div className="w-full bg-cover bg-[#f5fffa]">
      <div className="pt-4 relative">
        <h1 className="font-bold text-3xl text-[#DA00FF] text-center pb-3">RESULTS</h1>
        <div className={`flex flex-col justify-between pt-4 items-center ${!isFormFilled ? 'blur-md' : 'blur-0'}`}>
          <div className="sm:w-full w-[95%] max-w-[600px] flex flex-col justify-center items-center">
            <div
              ref={chartRef}
              style={{
                width: '100%',
                height: '450px',
              }}
            ></div>
          </div>
          <div className="mb-4">
            {type === 'emi' && (
              <div className="text-center">
                <h1 className="font-bold text-4xl whitespace-nowrap text-[#DA00FF]">{`₹ ${Math.round(emiResult.emi).toLocaleString('en-IN')}`}</h1>
                <p className="text-xl text-[#DA00FF]">EMI Monthly</p>
              </div>
            )}
            {type === 'interest' && (
              <div className="text-center">
                <h1 className="font-bold text-3xl text-[#DA00FF]">{`₹ ${Math.round(emiResult.totalInterest).toLocaleString('en-IN')}`}</h1>
                <p className="text-xl text-[#DA00FF]">Total Interest</p>
              </div>
            )}
          </div>

          <div className="sm:order-2 order-1 flex flex-col">
            <div className="sm:order-1 order-2 text-center flex md:flex-row flex-col justify-center md:gap-10 gap-5 items-center pb-12">
              <div>
                <h1 className="text-2xl font-bold whitespace-nowrap">{`₹ ${Math.abs(
                  Math.round(emiResult.totalPayment - emiResult.totalInterest)
                ).toLocaleString('en-IN')}`}</h1>
                <p className="text-lg">Principal Amount</p>
              </div>
              <div>
                <h1 className="text-2xl font-bold">{`₹ ${Math.round(emiResult.totalPayment).toLocaleString('en-IN')}`}</h1>
                <p className="text-lg">Total Payable (Principal + Interest)</p>
              </div>
              <div>
                <h1 className="text-2xl font-bold">{`₹ ${Math.round(emiResult.totalInterest).toLocaleString('en-IN')}`}</h1>
                <p className="text-lg">Total Interest Payable</p>
              </div>
            </div>
          </div>
        </div>
        {!isFormFilled &&
          <div className="absolute top-0 left-0 right-0 bottom-0 w-full h-full bg-white bg-opacity-0 flex flex-col items-center justify-center z-10">
            <p className="text-[#3A3A3A] text-xl text-center md:text-3xl">
              Fill out the form to view the results
            </p>
            <button
              onClick={handleButtonClick}
              className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-6 text-white font-bold hover:scale-105 transition-custom"
            >
              Fill Form
            </button>
            <ClaimFormDialog
              isShow={isDialogOpen}
              onClose={handleFormClose}
              prize=" Education Loan EMI Calculator"
              leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
              onClickName='fill form for view result'
            />
          </div>
        }
      </div>
    </div>
  );
};

export default Results;
