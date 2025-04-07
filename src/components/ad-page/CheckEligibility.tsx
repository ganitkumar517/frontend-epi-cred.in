import React from "react";

const CheckEligibility = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // Smooth scroll to top
  };

  return (
    <div className="w-full bg-[#001E4B] my-12">
      <div className="flex flex-col md:flex-row justify-between md:gap-0 gap-8 items-center md:px-16 py-8">
        <p className="lg:text-3xl md:text-xl text-sm text-white font-bold">
          Find the loan options available for you
        </p>
        <button
          onClick={scrollToTop} // Added scroll to top
          className="bg-white p-2 w-[160px] sm:w-[220px] md:text-xl rounded-lg text-[#DA00FF] font-bold hover:scale-105 transition-custom"
        >
          Check Eligibility
        </button>
      </div>
    </div>
  );
};

export default CheckEligibility;
