import React from "react";
import Image from "next/image";

const JobDetailBanner = ({job}:any) => {
  return (
    <div
      className="bg-white flex flex-col  py-10 "
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg",
      }}
    >
      <div className="flex  justify-between items-start lg:px-16 sm:px-8 px-6 py-8">
      <div>
        <h1 className="text-4xl text-gradient font-bold py-4">{job.title}</h1>
        <p className="text-[#3A3A3A] text-2xl ">{job.location}</p>
      </div>
      <div>
        <Image src='/career-page/logo.svg' width={174} height={250} alt='logo' />
      </div>

      </div>
    </div>
  );
};

export default JobDetailBanner;
