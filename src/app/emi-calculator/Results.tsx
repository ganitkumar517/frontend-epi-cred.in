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
      legend: {
        orient: 'vertical',
        left: 'center',
        padding: [0, 0, 0, 20],
        textStyle: {
          fontSize: 17,
        },
      },
      series: [
        {
          type: 'pie',
          radius: ['75%', '50%'],
          silent: true,
          label: {
            show: false,
          },
          itemStyle: {
            color: '#ffffff',
            shadowBlur: 20,
            shadowColor: 'rgba(0, 0, 0, 0.2)',
          },
          data: [{ value: 1 }, { value: 2 }],
        },
        {
          name: 'Access From',
          type: 'pie',
          radius: ['40%', '70%'],
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2,
          },
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
          startAngle: 0,
          endAngle: 360,
          data: [
            {
              value: Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest)),
              name: `Principal Amount-${Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest)).toLocaleString('en-IN')}`,
              itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                  { offset: 0, color: '#DA00FF' },
                  { offset: 1, color: '#4479CE' },
                ]),
              },
            },
            {
              value: emiResult.totalInterest,
              name: `Total Interest-${emiResult.totalInterest.toLocaleString('en-IN')}`,
              itemStyle: { color: '#F97878' },
            },
          ],
        },
      ],
    };

    option && myChart.setOption(option);

    return () => {
      myChart.dispose();
    };
  }, [emiResult]);

  return (
    <div className='w-full lg:w-auto bg-cover bg-no-repeat' style={{ backgroundImage: "url('/image/ResultsBackground.svg')" }}>
      <div className='px-8 pt-4'>
        <h1 className='font-bold text-3xl text-[#DA00FF] text-center pb-3'>RESULTS</h1>
        <div className='flex flex-col md:flex-row justify-between md:gap-6 pt-10 items-center'>
          <div className=' md:mb-28 mb-8'>
            {type === 'emi' && (
              <div className='text-center'>
                <h1 className='font-bold text-4xl whitespace-nowrap text-[#DA00FF]'>{`₹ ${Math.round(emiResult.emi).toLocaleString('en-IN')}`}</h1>
                <p className='text-xl text-[#DA00FF]'>EMI Monthly</p>
              </div>
            )}
            {type === 'interest' && (
              <div className='text-center'>
                <h1 className='font-bold text-3xl text-[#DA00FF]'>{`₹ ${Math.round(emiResult.totalInterest).toLocaleString('en-IN')}`}</h1>
                <p className='text-xl text-[#DA00FF]'>Total Interest</p>
              </div>
            )}
          </div>

          <div className=' sm:order-2 order-1 flex flex-col'>
            <div className='sm:w-[500px] w-[380px]'>
              <div id='main' className='lg:pr-6' style={{ maxWidth: '400px', width: '100%', height: '450px' }}></div>
            </div>
            <div className='sm:order-1 order-2 text-center flex md:flex-row flex-col justify-center md:gap-10 gap-5 items-center pb-12'>
              <div>
                <h1 className='text-2xl font-bold whitespace-nowrap'>{`₹ ${Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest)).toLocaleString('en-IN')}`}</h1>
                <p className='text-lg'>Principal Amount</p>
              </div>
              <div>
                <h1 className='text-2xl font-bold'>{`₹ ${Math.round(emiResult.totalPayment).toLocaleString('en-IN')}`}</h1>
                <p className='text-lg'>Total Payable (Principal + Interest)</p>
              </div>
              <div>
                <h1 className='text-2xl font-bold'>{`₹ ${Math.round(emiResult.totalInterest).toLocaleString('en-IN')}`}</h1>
                <p className='text-lg'>Total Interest Payable</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
