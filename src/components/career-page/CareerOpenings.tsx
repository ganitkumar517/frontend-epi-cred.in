import React from "react";
import OpeningCategory from "./OpeningCategory";

const CareerOpenings = () => {
  return (
    <div className="bg-[#F9F9F9] flex flex-col py-10 justify-center items-center text-center pt-28">
      <h1 className="text-[#DA00FF] font-bold text-xl ">Come Join Us</h1>
      <h1 className="text-[#02347D] font-bold sm:text-4xl text-2xl py-2">
        Career Openings
      </h1>
      <p className="text-[#3A3A3A] sm:text-sm text-xs">
        We’re always looking for creative, talented self-starters to join the
        JMC family. Check out our open roles below and fill out an application.
      </p>
      <div>
        <OpeningCategory />
      </div>
    </div>
  );
};

export default CareerOpenings;
