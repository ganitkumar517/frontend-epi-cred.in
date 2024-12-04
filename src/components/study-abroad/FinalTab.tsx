import React from "react";
import ReactECharts from "echarts-for-react";
import CalculatorDialogue from "./CalculatorDialogue";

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
    colors: ["#FDE220", "#031B65", "#E20725", "#318341", "#B2B2B2", "#B00B72"],
    values: [
      {
        value: parseInt(costData.data.programCoastPercentage),
        name: "Program Fees",
      },
      {
        value: parseInt(costData.data.accommodationPercentage),
        name: "Accommodation",
      },
      { value: parseInt(costData.data.foodPercentage), name: "Food" },
      {
        value: parseInt(costData.data.transportationPercentage),
        name: "Transportation",
      },
      {
        value: parseInt(costData.data.miscellaneousPercentage),
        name: "Miscellaneous",
      },
      { value: parseInt(costData.data.otherPercentage), name: "Others" },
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
        avoidLabelOverlap: false,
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
          formatter: () =>
            `${costData.data.totalCost + " " + costData.data.symbol}`,
        },
        emphasis: {
          label: {
            show: false,
          },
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
          <p className="font-bold sm:text-xl sm:my-6">
            Cost of studying in abroad (Monthly)
          </p>
          <ul>
            {constants.values.map((item, index) => (
              <li key={index} className="sm:my-8 my-5 cursor-pointer">
                <span
                  className="p-1 px-4 rounded-lg mr-2"
                  style={{ backgroundColor: constants.colors[index] }}
                ></span>
                {item.name}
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