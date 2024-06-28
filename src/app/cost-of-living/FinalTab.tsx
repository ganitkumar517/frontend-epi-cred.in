import React, { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import CalculatorDialogue from "./CalculatorDialogue";
interface FinalTab {
  costData: any;
}
const FinalTab: React.FC<{ costData: any, step : any }> = ({ costData, step }) => {
  // Constants
  let constants = {
    colors: ["#031B65", "#FDE220", "#E20725", "#B00B72"],
    values: [
      {
        value: parseInt(costData.data.accommodationPercentage),
        name: "Accomodation",
      },
      { value: parseInt(costData.data.foodPercentage), name: "Food" },
      {
        value: parseInt(costData.data.transportationPercentage),
        name: "Transportation",
      },
      {
        value: parseInt(costData.data.miscellaneousPercentage),
        name: "Utilities",
      },
    ],
  };

  // options for chart
  const chartOption = {
    tooltip: {
      trigger: "item",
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
      <div
        className="flex flex-row justify-between gap-12 p-4 rounded-[12px]"
        style={{ backgroundColor: "rgba(227, 71, 49, 0.09)" }}
      >
        <CalculatorDialogue costData={costData?.data} step={step} />
        <div className="flex flex-col gap-6 w-[40%] p-4 ">
          <p className="font-bold text-xl my-6">
            Cost of living for abroad (Monthly)
          </p>
          <ul>
            {constants.values.map((item, index) => (
              <li key={index} className="my-8 cursor-pointer">
                <span
                  className="p-1 px-4 rounded-lg mr-2"
                  style={{ backgroundColor: constants.colors[index] }}
                ></span>
                {item.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center align-middle gap-6 w-[55%] p-4 my-10">
          {/* // Chart */}
          <ReactECharts option={chartOption} />
        </div>
      </div>
    </div>
  );
};
export default FinalTab;
