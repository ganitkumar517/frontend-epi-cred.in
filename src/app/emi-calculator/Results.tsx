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
        padding: [0,0,0,20],
        textStyle: {
          fontSize: 17,
        },
      },
      series: [{
        type: 'pie',
        radius: ['75%', '50%'], 
        silent: true, 
        label: {
          show: false
        },
        itemStyle: {
          color: '#ffffff', 
          shadowBlur: 20, 
          shadowColor: 'rgba(0, 0, 0, 0.2)' 
        },
        data: [{ value: 1 }, { value: 2 }] 
      },
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '50%'],
        itemStyle: {
          borderRadius: 10, 
          borderColor: '#fff', 
          borderWidth: 2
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
            value: Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest)), name: `Principal Amount-${Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest))}`, itemStyle: {
              color: new echarts.graphic.LinearGradient(
                0, 0, 1, 0, 
                [
                  { offset: 0, color: '#DA00FF' }, 
                  { offset: 1, color: '#4479CE' }  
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
    <div className=' sm:bg-cover bg-no-repeat' style={{ backgroundImage: "url('/image/ResultsBackground.svg')" }}>
      <div className='px-8 pt-7'>
        <h1 className='font-bold text-3xl text-[#DA00FF] text-center pb-3'>RESULTS</h1>
        <div className='flex flex-col md:flex-row justify-center gap-10 items-center '>
          <div className='text-center space-y-8 sm:order-1 order-2'>
            <div className=' space-y-2'>
              <h1 className='text-3xl font-bold'>{`₹ ${Math.abs(Math.round(emiResult.totalPayment - emiResult.totalInterest))}`}</h1>
              <p className='text-xl'>Principal Amount</p>
            </div>
            <div className=' space-y-2'>
              <h1 className='text-3xl font-bold'>{`₹ ${Math.round(emiResult.totalPayment)}`}</h1>
              <p className='text-xl'>Total Payable (Principle + Interest)</p>
            </div>
            <div className=' space-y-2'>
              <h1 className='text-3xl font-bold'>{`₹ ${Math.round(emiResult.totalInterest)}`}</h1>
              <p className='text-xl'>Total Interest Payable</p>
            </div>
          </div>
          <div className='sm:text-center   sm:order-2 order-1'>
            <div className='sm:w-[500px] w-[380px]'>

            <div id='main' className='pr-6' style={{ maxWidth: '500px',width:'100%', height: '450px' }}></div>
            </div>

            {type === 'emi' && (
              <div className=' text-center'>
                <h1 className='font-bold text-3xl text-[#DA00FF]'>{`₹ ${Math.round(emiResult.emi)}`}</h1>
                <p className='text-xl text-[#DA00FF]'>EMI Monthly</p>
              </div>
            )}
            {type === 'interest' && (
              <div className=' text-center'>
                <h1 className='font-bold text-3xl text-[#DA00FF]'>{`₹ ${Math.round(emiResult.totalInterest)}`}</h1>
                <p className='text-xl text-[#DA00FF]'>Total Interest</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
            

            
                
