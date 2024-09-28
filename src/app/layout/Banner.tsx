import Image from 'next/image';
import React from 'react';

interface BannerProps {
  title: React.ReactNode;
  description:React.ReactNode;
  imageSrc: string; 
}

const Banner: React.FC<BannerProps> = ({ title, description, imageSrc }) => {
  return (
    <div
      className="bg-white flex flex-col gap-20 py-20"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <div className="flex justify-between md:mx-16 lg:mx-24 sm:mx-10 mx-4">
        <div className="flex flex-col gap-4">
          <h1 className="font-bold lg:text-6xl md:text-3xl text-2xl text-gradient text-gradient">
            {title}
          </h1>
          <p className="text-normal lg:text-2xl  sm:text-lg text-sm text-[#020238]">
            {description}
          </p>
        </div>
        <Image
          src={imageSrc}
          alt="flag"
          className="lg:w-[250px] md:w-[180px] sm:w-[130px] w-[100px]"
          height={350}
          width={250}
        />
      </div>
    </div>
  );
};

export default Banner;
