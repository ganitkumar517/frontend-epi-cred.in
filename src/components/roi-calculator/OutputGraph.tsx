'use client'

import React, { useEffect } from 'react';
import * as echarts from 'echarts';

const OutputGraph: React.FC = () => {
  useEffect(() => {
    const chartDom = document.getElementById('main')!;
    
    // Check if chartDom exists
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);

    const option: echarts.EChartsOption = {
      title: {
        text: 'Country Data Comparison',
        textStyle: {
          fontWeight: 'bold' // Bold title
        }
      },
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['Australia', 'Japan', 'United States', 'Germany', 'Canada'],
        textStyle: {
          fontWeight: 'bold' // Bold legend text
        }
      },
      grid: {
        left: '7%',
        right: '12%',
        bottom: '5%',
        top: '10%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['1', '2', '3', '4', '5', '6', '7', '8'], // X-axis data
        axisLabel: {
          fontWeight: 'bold' // Bold axis labels
        }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 1600000, // Max value to 16 lakhs (1,600,000)
        axisLabel: {
          fontWeight: 'bold',
          formatter: function (value: number) {
            return value / 100000 + 'l'; // Convert to lakhs and append 'l'
          }
        }
      },
      series: [
        {
          name: 'Australia',
          type: 'line',
          data: [200000, 300000, 400000, 600000, 800000, 1000000, 1200000, 1400000],
          lineStyle: {
            width: 3 // Bold line
          }
        },
        {
          name: 'Japan',
          type: 'line',
          data: [100000, 300000, 500000, 700000, 900000, 1100000, 1300000, 1500000],
          lineStyle: {
            width: 3 // Bold line
          }
        },
        {
          name: 'United States',
          type: 'line',
          data: [400000, 500000, 600000, 700000, 800000, 900000, 1000000, 1200000],
          lineStyle: {
            width: 3 // Bold line
          }
        },
        {
          name: 'Germany',
          type: 'line',
          data: [200000, 400000, 600000, 800000, 1000000, 1200000, 1400000, 1600000],
          lineStyle: {
            width: 3 // Bold line
          }
        },
        {
          name: 'Canada',
          type: 'line',
          data: [300000, 500000, 700000, 900000, 1100000, 1300000, 1500000, 1700000],
          lineStyle: {
            width: 3 // Bold line
          }
        }
      ]
    };

    myChart.setOption(option);
    chartDom.style.backgroundColor = '#FCEAFF';

    // Cleanup the chart instance on component unmount
    return () => {
      myChart.dispose();
    };
  }, []);

  return (
    <div className='px-24'>
      <h1 className='font-semibold text-xl py-10'>Output Graph:</h1>
      <div id="main" className='pt-8' style={{ height: '400px', width: '100%' }} /> {/* Ensure the container has a width */}
    </div>
  );
};

export default OutputGraph;
