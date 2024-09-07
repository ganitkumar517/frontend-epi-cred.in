'use client';

import React, { useEffect } from 'react';
import * as echarts from 'echarts';

interface ResultsProps {
  emiResult: {
    emi: number;
    totalInterest: number;
    totalPayment: number;
  };
  type: 'emi' | 'interest';
}

const Results: React.FC<ResultsProps> = ({ emiResult, type }) => {
  useEffect(() => {
    // Initialize the chart
    var chartDom = document.getElementById('main')!;
    var myChart = echarts.init(chartDom);
    var option: echarts.EChartsOption;

    option = {
      tooltip: {
        trigger: 'item',
      },
      series: [{
        type: 'pie',
        radius: ['75%', '50%'], // Slightly larger than the main pie chart
        silent: true, // Disable interactions for the background
        label: {
          show: false
        },
        itemStyle: {
          color: '#ffffff', // White color for the circle
          shadowBlur: 20, // Shadow blur effect
          shadowColor: 'rgba(0, 0, 0, 0.2)' // Shadow color
        },
        data: [{ value: 1 }, { value: 2 }] // Dummy data to create the circle
      },
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '50%'],
        itemStyle: {
          borderRadius: 10, // Set border radius for slices
          borderColor: '#fff', // Optional: white border around slices
          borderWidth: 2
        },
        // adjust the start and end angle
        startAngle: 0,
        endAngle: 360,

        data: [
          {
            value: Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest)), name: `Principal Amount-${Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest))}`, itemStyle: {
              color: new echarts.graphic.LinearGradient(
                0, 0, 1, 0, // 90deg gradient
                [
                  { offset: 0, color: '#DA00FF' }, // Start color
                  { offset: 1, color: '#4479CE' }  // End color
                ]
              ),
            }
          },
          { value: emiResult.totalInterest, name: `Total Interest-${emiResult.totalInterest}`, itemStyle: { color: '#F97878', } },

        ]
      }
      ]
    };

    option && myChart.setOption(option);


    return () => {
      myChart.dispose();
    };
  }, [emiResult]);

  return (
    <div className='h-[720px] bg-cover bg-no-repeat' style={{ backgroundImage: "url('/image/ResultsBackground.svg')" }}>
      <div className='px-8 pt-7'>
        <h1 className='font-bold text-3xl text-[#DA00FF] text-center'>RESULTS</h1>
        <div className='flex justify-center gap-10 items-center'>
          <div className='text-center space-y-8 '>
            <div className=' space-y-2'>
              <h1 className='text-3xl font-bold'>{`₹ ${Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest))}`}</h1>
              <p className='text-[20px]'>Principal Amount</p>
            </div>
            <div className=' space-y-2'>
              <h1 className='text-3xl font-bold'>{`₹ ${Math.round(emiResult.totalPayment)}`}</h1>
              <p className='text-[20px]'>Total Payable (Principle + Interest)</p>
            </div>
            <div className=' space-y-2'>
              <h1 className='text-3xl font-bold'>{`₹ ${Math.round(emiResult.totalInterest)}`}</h1>
              <p className='text-[20px]'>Total Interest Payable</p>
            </div>
          </div>
          <div className='text-center'>
            <div id='main' style={{ width: '600px', height: '400px', marginLeft: '30px' }}></div>
            {type === 'emi' && (
              <div className='space-y-2 text-center'>
                <h1 className='font-bold text-3xl text-[#DA00FF]'>{`₹${Math.round(emiResult.emi)}`}</h1>
                <p className='text-[20px] text-[#DA00FF]'>EMI Monthly</p>
              </div>
            )}
            {type === 'interest' && (
              <div className='space-y-2 text-center'>
                <h1 className='font-bold text-3xl text-[#DA00FF]'>{`₹${Math.round(emiResult.totalInterest)}`}</h1>
                <p className='text-[20px] text-[#DA00FF]'>Total Interest</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
