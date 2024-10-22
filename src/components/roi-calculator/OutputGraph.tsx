'use client';

import React, { useEffect } from 'react';
import * as echarts from 'echarts';

const OutputGraph: React.FC = () => {
  useEffect(() => {
    const chartDom = document.getElementById('main')!;
    
    if (!chartDom) return;

    const myChart = echarts.init(chartDom);

    

    const option: echarts.EChartsOption = {
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: ['Australia', 'Japan', 'United States', 'Germany', 'Canada'],
        textStyle: {
          fontWeight: 'bold',
          fontSize: 13,
        },
      },
      grid: {
        left: '7%',
        right: '12%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['0', '1', '2', '3', '4', '5', '6', '7', '8'],
        axisLabel: {
          fontWeight: 'bold',
          fontSize: 16,
        },
        name: 'Years',
        nameLocation: 'middle',
        nameGap: 30,
        nameTextStyle: {
          fontWeight: 'bold',
          fontSize: '20px',
        },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 1600000,
        axisLabel: {
          fontWeight: 'bold',
          fontSize: 16,
          formatter: function (value: number) {
            return value / 100000 + 'L';
          },
        },
        name: 'Savings',
        nameLocation: 'middle',
        nameGap: 30,
        nameTextStyle: {
          fontWeight: 'bold',
          fontSize: '20px',
        },
      },
      series: [
        {
          name: 'Australia',
          type: 'line',
          data: [0, 200000, 300000, 400000, 600000, 800000, 1000000, 1200000, 1400000],
          lineStyle: {
            width: 3,
          },
        },
        {
          name: 'Japan',
          type: 'line',
          data: [0, 100000, 300000, 500000, 700000, 900000, 1100000, 1300000, 1500000],
          lineStyle: {
            width: 3,
          },
        },
        {
          name: 'United States',
          type: 'line',
          data: [0, 400000, 500000, 600000, 700000, 800000, 900000, 1000000, 1200000],
          lineStyle: {
            width: 3,
          },
        },
        {
          name: 'Germany',
          type: 'line',
          data: [0, 200000, 400000, 600000, 800000, 1000000, 1200000, 1400000, 1600000],
          lineStyle: {
            width: 3,
          },
        },
        {
          name: 'Canada',
          type: 'line',
          data: [0, 300000, 500000, 700000, 900000, 1100000, 1300000, 1500000, 1200000],
          lineStyle: {
            width: 3,
          },
        },
      ],
    };

    myChart.setOption(option);
    chartDom.style.backgroundColor = '#FCEAFF';

    // Make the chart responsive by adding the resize event listener
    const handleResize = () => {
      myChart.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      myChart.dispose();
    };
  }, []);

  return (
    <div className='px-2 sm:px-6 lg:px-24 '>
      <h1 className='font-semibold text-xl py-10'>Output Graph:</h1>
      <div id="main" className='pt-8 w-[420px]' style={{ height: '80vh', width: '100%' }} />
    </div>
  );
};

export default OutputGraph;
