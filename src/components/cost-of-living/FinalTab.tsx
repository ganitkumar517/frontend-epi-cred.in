import React from "react";
import ReactECharts from "echarts-for-react";
import CalculatorDialogue from "./CalculatorDialogue";
import MobileCalculatorDialogue from "./MobileCalculatorDialogue";

interface FinalTabProps {
  costData: any;
  step: any;
}

const FinalTab: React.FC<FinalTabProps> = ({ costData, step }) => {

  if (!costData || !costData?.data) {
    return <div>Loading...</div>;

  }


  let constants = {
    colors: ["#031B65", "#FDE220", "#E20725", "#B00B72"],
    values: [
      {
        value: parseInt(costData?.data?.accommodationPercentage) || 0,
        name: "Accommodation",
        cost: parseInt(costData.data.cost.accommodationCost)
      },
      {
        value: parseInt(costData?.data?.foodPercentage) || 0, name: "Food",
        cost: parseInt(costData.data.cost.foodCost)

      },
      {
        value: parseInt(costData?.data?.transportationPercentage) || 0,
        name: "Transportation",
        cost: parseInt(costData.data.cost.transportationCost)
      },
      {
        value: parseInt(costData?.data?.miscellaneousPercentage) || 0,
        name: "Utilities",
        cost: parseInt(costData.data.cost.miscellaneousCost)
      },
    ],
  };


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
        name: "Estimated Percentage share",
        type: "pie",
        radius: ["50%", "85%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 1,
        },
        label: {
          show: true,
          position: "center",
          fontSize: 20,
          fontWeight: "bold",
          formatter: () =>
            `${(costData.data.totalCost).toFixed(2) + " " + costData.data.symbol
            }`,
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
      <div className="flex md:flex-row flex-col justify-between md:gap-12 p-4 md:px-8 rounded-[12px]"
        style={{ backgroundColor: "rgba(227, 71, 49, 0.09)" }}
      >
        <div className="flex flex-col sm:gap-6 md:w-[40%]">
          <p className="font-bold sm:text-xl my-6">
            Cost of living for abroad (Monthly)
          </p>
          <ul>
            {constants.values.map((item, index) => (
              <li key={index} className="sm:my-8 my-5 cursor-pointer text-[#4479CE]">
                <span
                  className="p-1 px-4 rounded-lg mr-2"
                  style={{ backgroundColor: constants.colors[index] }}
                ></span>
                {item.name + " (" + (item.cost + costData.data.symbol) + ")"}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center align-middle gap-6 md:w-[55%] p-4 md:my-10">
          {/* Chart */}
          <ReactECharts option={chartOption} />
        </div>
      </div>
    </div>
  );
};

export default FinalTab;
