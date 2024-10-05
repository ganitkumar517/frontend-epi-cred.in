import React, { useRef, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register necessary Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const LoanInterestGraph = ({ type }: { type: string }) => {
  const yAxisLabels = ['MBA', 'Computer', 'Business', 'Politics', 'Research'];

  const tenureChartRef = useRef<ChartJS<'bar'> | null>(null); // Ref for the tenure chart
  const interestChartRef = useRef<ChartJS<'bar'> | null>(null); // Ref for the interest chart

  useEffect(() => {
    if (tenureChartRef.current) {
      const ctx = tenureChartRef.current.ctx;
      const gradientPink = ctx.createLinearGradient(0, 0, 0, 400);
      gradientPink.addColorStop(0, '#DA00FF');
      gradientPink.addColorStop(1, '#F7D3FD');

      tenureData.datasets[0].backgroundColor = gradientPink as any; // Cast to 'any' to bypass TypeScript error
    }

    if (interestChartRef.current) {
      const ctx = interestChartRef.current.ctx;
      const gradientBlue = ctx.createLinearGradient(0, 0, 0, 400);
      gradientBlue.addColorStop(0, '#4479CE');
      gradientBlue.addColorStop(1, '#9BD5FF');

      interestData.datasets[0].backgroundColor = gradientBlue as any; // Cast to 'any' to bypass TypeScript error
    }
  }, []);

  // Data for Tenure of Loan
  const tenureData = {
    labels: yAxisLabels,
    datasets: [
      {
        label: 'Tenure of Loan (Years)',
        data: [3, 2, 3, 2, 4], // Adjusted data for tenure
        borderRadius: 20, // Rounded bars
        backgroundColor: '#F7D3FD', // Default color before applying gradient
      },
    ],
  };

  // Data for Rate of Interest
  const interestData = {
    labels: yAxisLabels,
    datasets: [
      {
        label: 'Rate of Interest (%)',
        data: [8.5, 9, 13, 11, 9], // Adjusted data for interest rates
        borderRadius: 20, // Rounded bars
        backgroundColor: '#9BD5FF', // Default color before applying gradient
      },
    ],
  };

  const options = {
    indexAxis: 'y' as const, // 'as const' to assert specific string type
    responsive: true,
    scales: {
      x: {
        beginAtZero: true,
        min: 0,
        max: 6, // Max value for Tenure of Loan
        grid: {
          display: false, // Remove grid lines
        },
        ticks: {
          stepSize: 1, // Equal spacing for Tenure of Loan
        },
      },
      y: {
        grid: {
          display: false, // Remove grid lines
        },
        ticks: {
          display: false,
          font: {
            weight: 'bold', // Make Y-axis labels bold
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false, // Show legend
        position: 'top',
      },
    },
    barThickness: 20, // Reduced bar thickness
  };

  const mirroredOptions = {
    ...options,
    scales: {
      ...options.scales,
      x: {
        min: 8,
        max: 14, // Max value for Rate of Interest
        stepSize: 1, // Steps of 1 for Rate of Interest
        reverse: true,
        grid: {
          display: false, // Remove grid lines
        },
        ticks: {
          mirror: false, // Place tick marks below the bars
          stepSize: 1, // Equal spacing for Rate of Interest
        },
      },
      y: {
        position: 'right',
        display: true, // Hide Y-axis for the mirrored chart
        grid: {
          display: false, // Ensure grid lines are not displayed
        },
        ticks: {
          display: false, // Hide Y-axis tick labels (text)
        },
        border: {
          display: true,
          color: 'rgba(0, 0, 0, 0.1)', // Set line color to light grey (similar to default x-axis color)
        },
      },
    },
    barThickness: 20, // Reduced bar thickness
  };

  return (
    <div className='scale-90'>
      <div className="flex justify-center items-center space-x-1 p-6">
        {/* Rate of Interest Chart (mirrored) */}
        <div className="w-[600px] h-[400px]">
          <div>
            <h2 className="text-center text-lg font-bold text-[#02347D] mb-4">Rate of Interest</h2>
          </div>
          {/* <Bar ref={interestChartRef} data={interestData} options={mirroredOptions} /> */}
        </div>

        {/* Conditionally render either courses or countries */}
        <div className=' h-[380px]'>
          <div>
            <p className='text-blue-500 text-center '>{type === 'courses' ? 'Courses' : 'Countries'}</p>
          </div>
          <ul className='flex flex-col gap-[16px] font-bold text-lg text-center pb-2 pt-1'>
            {type === 'courses' ? (
              <>
                <li className='border p-1.5 rounded-[6px]'>MBA</li>
                <li className='border p-1.5 rounded-[6px]'>Research</li>
                <li className='border whitespace-nowrap p-1.5 rounded-[6px]'>Computer Science</li>
                <li className='border p-1.5 rounded-[6px]'>Business</li>
                <li className='border p-1.5 rounded-[6px]'>Politics</li>
              </>
            ) : (
              <>
                <li className='border p-1.5 rounded-[6px]'>USA</li>
                <li className='border p-1.5 rounded-[6px]'>Canada</li>
                <li className='border whitespace-nowrap p-1.5 rounded-[6px]'>Australia</li>
                <li className='border p-1.5 rounded-[6px]'>Germany</li>
                <li className='border p-1.5 rounded-[6px]'>UK</li>
              </>
            )}
          </ul>
        </div>

        {/* Tenure of Loan Chart */}
        <div className="w-[600px] h-[400px]">
          <h2 className="text-center font-bold text-lg text-[#02347D] mb-4">Tenure of Loan</h2>
          {/* <Bar ref={tenureChartRef} data={tenureData} options={options} /> */}
        </div>
      </div>
    </div>
  );
};

export default LoanInterestGraph;
