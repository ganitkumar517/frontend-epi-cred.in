
import Image from 'next/image';
import React from 'react';


const StudyAbroadBanner = () => {
  return (
    <div className="bg-white flex flex-col py-10"
      style={{ backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg" }}>
      <div className="flex flex-col sm:flex-row-reverse justify-between items-center lg:px-16 sm:px-8 px-6">
        {/* Image First on Mobile, Right on Tablet/Desktop */}
        <div className="flex justify-center mb-4 md:mb-0">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
            <Image
              src={'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/krkf8ybqmj1qdmorwwym.svg'}
              alt="flag"
              layout="fill" // Dynamically fills the container
              objectFit="contain" // Maintains aspect ratio
              className="rounded-lg"
              priority // Optional: adds rounded corners
            />
          </div>
        </div>

        {/* Title and Description */}
        <div className="flex flex-col sm:gap-4">
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-gradient pb-3">
            Cost of Studying Abroad Calculator
          </h1>
          <p className="lg:text-2xl text-base text-[#008] font-bold pb-2 text-justify lg:max-w-[500px] sm:max-w-[300px]">
            Find Out How Much It Costs to Study Abroad
          </p>
          <p className='text-secondary-75 lg:max-w-[912px] md:max-w-[350px] pt-4 md:pt-0'>Studying in another country is an exciting dream, but planning for it can feel a bit overwhelming. That’s where EpiCred’s Cost of Studying Abroad Calculator comes in! Whether you’re thinking about studying in the USA, Canada, the UK, or Australia, our tool helps you figure out exactly how much money you’ll need for things like tuition, housing, food, and more. EpiCred’s Cost of Studying Abroad calculator simplifies it all, giving you accurate estimates and a stress-free way to plan your educational finances in just few minutes. Using this Cost of Studying Abroad Calculator, you’ll get a clear idea of all your costs and can focus on your studies abroad.</p>
        </div>
      </div>
    </div>
  );
};

export default StudyAbroadBanner;
