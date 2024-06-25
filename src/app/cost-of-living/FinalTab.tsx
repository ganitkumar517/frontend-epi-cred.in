import React from "react";
import ReactECharts from "echarts-for-react";
import CalculatorDialogue from "./CalculatorDialogue";

// Constants
const constants = {
  colors: ["#031B65", "#FDE220", "#E20725", "#B00B72"],
  values: [
    { value: 20, name: "Food" },
    { value: 35, name: "Housing" },
    { value: 25, name: "Transportation" },
    { value: 20, name: "Utilities" },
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
        formatter: () => "3900$",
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
interface FinalTab {
  costData: any;
}
const FinalTab: React.FC<FinalTab> = ({ costData }) => {
  return (
    <div className="font-montserrat">
      <div
        className="flex flex-row justify-between gap-12 p-4 rounded-[12px]"
        style={{ backgroundColor: "rgba(227, 71, 49, 0.09)" }}
      >
        <CalculatorDialogue costData={costData?.data} />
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
}
export default FinalTab
