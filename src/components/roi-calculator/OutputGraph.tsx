'use client';

import React, { useEffect } from 'react';
import * as echarts from 'echarts';
interface YearWiseData {
  year: number;
  salary: number;
}

interface GraphData {
  country: string;
  yearWiseData: YearWiseData[];
}

interface OutputGraphProps {
  data?: GraphData; // data is optional, so we can pass undefined initially
}

// Create an initial state for data
const initialData: GraphData = {
  country: 'Unknown',
  yearWiseData: [
    { year: 2024, salary: 0 },
    { year: 2025, salary: 0 },
  ],
};

const OutputGraph: React.FC<OutputGraphProps> = ({ data = initialData }) => {
  console.log(data, "this is data");

  useEffect(() => {
    const chartDom = document.getElementById('main')!;

    if (!chartDom) return;

    const myChart = echarts.init(chartDom);

    const option: echarts.EChartsOption = {
      title: {
        text: data?.country ?? 'Unknown Country', // Ensure text is not undefined
      },
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: [data?.country ?? 'Unknown Country'], // Ensure legend data is not undefined
        textStyle: {
          fontWeight: 'bold',
          fontSize: 13,
        },
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      toolbox: {
        feature: {
          saveAsImage: {}
        }
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data?.yearWiseData?.map((ele: any) => ele?.year) ?? [],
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
        type: 'value'
      },
      series: [
        {
          name: data?.country,
          type: 'line',
          stack: 'Total',
          // smooth: true,
          data: data?.yearWiseData?.map((ele: any) => ele?.salary) ?? [{ year: 2024, salary: 0 },
          { year: 2025, salary: 0 }, { year: 2026, salary: 0 },
          { year: 2027, salary: 0 },],
          lineStyle: {
            width: 3,
          },
        }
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
  }, [data]);

  return (
    <div className='px-2 sm:px-6 lg:px-24'>
      <h1 className='font-semibold text-xl py-10'>Output Graph:</h1>
      <div id="main" className='pt-8 w-[420px]' style={{ height: '80vh', width: '100%' }} />
    </div>
  );
};

export default OutputGraph;
