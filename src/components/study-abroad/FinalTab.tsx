import React from "react";
import ReactECharts from "echarts-for-react";
import CalculatorDialogue from "./CalculatorDialogue";
import SchoolIcon from '@mui/icons-material/School';

interface CostData {
  data: {
    programCoastPercentage: string;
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

// Define the props for FinalTab component
interface FinalTabProps {
  costData: CostData;
  step: number;
}

const FinalTab: React.FC<FinalTabProps> = ({ costData, step }) => {
  // Constants
  const constants = {
    colors: ["#031B65", "#E20725", "#318341", "#B2B2B2", "#B00B72"],
    values: [
      {
        value: parseInt(costData.data.accommodationPercentage),
        name: "Accommodation",
        cost: parseInt(costData.data.cost.accommodationCost)
      },
      {
        value: parseInt(costData.data.foodPercentage), name: "Food",
        cost: parseInt(costData.data.cost.foodCost)
      },
      {
        value: parseInt(costData.data.transportationPercentage),
        name: "Transportation",
        cost: parseInt(costData.data.cost.transportationCost)
      },
      {
        value: parseInt(costData.data.miscellaneousPercentage),
        name: "Miscellaneous",
        cost: parseInt(costData.data.cost.miscellaneousCost)

      },
      // { value: parseInt(costData.data.otherPercentage), name: "Others" },
    ],
  };

  // options for chart
  const chartOption = {
    tooltip: {
      trigger: "item",
      formatter: (value: any) =>
        `${value.name + " " + value.value + "%"}`,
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
          fontSize: 25,
          fontWeight: "bold",
          formatter: () => {
            const totalCost = costData.data.totalCost || 0;
            return `${totalCost.toFixed(2)} ${costData.data.symbol || ''}`;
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
      <div
        className="flex md:flex-row flex-col justify-between md:gap-12 p-4 rounded-[12px]"
        style={{ backgroundColor: "rgba(227, 71, 49, 0.09)" }}
      >
        <div className="flex flex-col sm:gap-6 md:w-[40%] p-4 ">
          <p className="font-bold sm:text-xl my-6">
            Cost of studying in abroad (Monthly)
          </p>
          <ul>
            <p>
              <SchoolIcon className="mr-2 ml-1" fontSize="medium" /> Program fee ({Math.floor(costData.data.cost.programCost)} {costData.data.symbol})
            </p>
            {constants.values.map((item, index) => (
              <li key={index} className="sm:my-8 my-5 cursor-pointer">
                <span
                  className="p-1 px-4 rounded-lg mr-2"
                  style={{ backgroundColor: constants.colors[index] }}
                ></span>
                {item.name + " (" + (item.cost + costData.data.symbol) + ")"}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center align-middle sm:gap-6 md:w-[55%] p-4 md:my-10">
          {/* // Chart */}
          <ReactECharts option={chartOption} />

        </div>
      </div>
    </div>
  );
};

export default FinalTab