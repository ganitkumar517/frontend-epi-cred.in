import React from "react";

const JobDetailBanner = ({jobDetails}:any) => {
  return (
    <div
      className="bg-white flex flex-col  py-10 "
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg",
      }}
    >
      <div className="flex  justify-between items-center lg:px-16 sm:px-8 px-6 py-8">
      <div>
        <h1 className="text-4xl text-gradient font-bold py-4">{jobDetails.title}</h1>
        <p className="text-[#3A3A3A] text-2xl ">{jobDetails.location}</p>
      </div>
      <button className="shin bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base h-10 nav-apply-now-button w-28 lg:w-36 font-bold">
        Apply Now
      </button>

      </div>
    </div>
  );
};

export default JobDetailBanner;
