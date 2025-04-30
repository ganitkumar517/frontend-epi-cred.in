import React from "react";
import ReactECharts from "echarts-for-react";
import CalculatorDialogue from "./CalculatorDialogue";
import SchoolIcon from '@mui/icons-material/School';

interface CostData {
  data: {
    programCostPercentage: string;
    accommodationPercentage: string;
    foodPercentage: string;
    transportationPercentage: string;
    miscellaneousPercentage: string;
    otherPercentage: string;
    totalCost: number;
    symbol: string;
    cost: any;
  };
}

interface FinalTabProps {
  costData: CostData;
  step: number;
  programListPayload: any;
}

const FinalTab: React.FC<FinalTabProps> = ({ costData, step, programListPayload }) => {
  // Extract numeric value from programDuration (e.g., "15 months" → 15)
  const programDurationString = programListPayload.programDuration || "12 months";
  const programDurationMonths = parseInt(programDurationString.match(/\d+/)?.[0] || "12", 10) || 12;

  // Calculate program cost per year
  const programCostPerYear = Math.floor(
    (parseInt(costData.data.cost.programCost) / programDurationMonths) * 12
  );

  // Constants with yearly costs
  const constants = {
    colors: [ "#E20725", "#318341", "#B2B2B2", "#B00B72"],
    values: [ 
      {
        value: parseInt(costData.data.accommodationPercentage),
        name: "Accommodation",
        cost: parseInt(costData.data.cost.accommodationCost) * 12, // Yearly cost
      },
      {
        value: parseInt(costData.data.foodPercentage),
        name: "Food",
        cost: parseInt(costData.data.cost.foodCost) * 12, // Yearly cost
      },
      {
        value: parseInt(costData.data.transportationPercentage),
        name: "Transportation",
        cost: parseInt(costData.data.cost.transportationCost) * 12, // Yearly cost
      },
      {
        value: parseInt(costData.data.miscellaneousPercentage),
        name: "Miscellaneous",
        cost: parseInt(costData.data.cost.miscellaneousCost) * 12, // Yearly cost
      },
    ],
  };

  const totalYearlyCost = constants.values.reduce((sum, item) => sum + (item.cost || 0), 0);

  // Options for chart
  const chartOption = {
    tooltip: {
      trigger: "item",
      formatter: (value: any) =>
        `${value.name}: ${value.value}% (${value.data.cost} ${costData.data.symbol} yearly)`,
    },
    legend: {
      show: false,
      top: "50%",
      left: "0",
      orient: "vertical",
    },
    series: [
      {
        name: "Estimated Amount",
        type: "pie",
        radius: ["50%", "85%"],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: true,
          position: "center",
          fontSize: typeof window !== 'undefined' && window.innerWidth < 768 ? 18 : 25,
          fontWeight: "bold",
          formatter: () => {
            return `${totalYearlyCost.toFixed(2)} ${costData.data.symbol || ''}`;
          },
        },
        emphasis: {
          focus: 'none',
        },
        labelLine: {
          show: false,
        },
        data: constants.values,
        color: constants.colors,
      },
    ],
  };

  return (
    <div className="font-montserrat">
      <div className="sm:py-10 lg:py-0">
        <CalculatorDialogue costData={costData?.data} step={step} />
      </div>
      <div  style={{ backgroundColor: "rgba(227, 71, 49, 0.09)" }} className='md:p-4 p-1 rounded-[12px]'>
          <p className="font-bold sm:text-xl my-6 text-center">
            Cost of studying abroad (Yearly)
          </p>

      <div
        className="flex md:flex-row flex-col justify-between lg:gap-12 gap-5 "
      >
        <div className="flex flex-col sm:gap-6 md:w-[40%] md:p-4 p-1 ">
          <ul>
           
            {constants.values.map((item, index) => (
              <li key={index} className="sm:my-8 my-5 cursor-pointer md:text-base text-sm">
                <span
                  className="p-1 px-4 rounded-lg mr-2"
                  style={{ backgroundColor: constants.colors[index] }} // Offset color index
                ></span>
                {`${item.name} (${item.cost} ${costData.data.symbol} yearly)`}
              </li>
            ))}
          </ul>
          <p className=' font-bold md:text-xl text-base text-blue-900'>
              <SchoolIcon className="mr-2 ml-1" fontSize="medium" /> Program fee (
              {programCostPerYear} {costData.data.symbol} yearly) <span className='md:text-sm text-xs text-gray-700 pl-5'><br/>(Not Included in this Pie Chart)</span>
            </p>
        </div>
        <div className="flex flex-col justify-center align-middle sm:gap-6 md:w-[55%] p-4 md:my-10">
          <ReactECharts option={chartOption} />
        </div>
      </div>
      </div>
    </div>
  );
};

export default FinalTab;