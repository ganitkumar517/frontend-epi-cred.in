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
      <div className="flex justify-between mx-20">
        <div className="space-y-10">
          <h1 className="font-bold text-5xl text-gradient text-gradient">
            {title}
          </h1>
          <p className="text-normal text-[24px]">
            {description}
          </p>
        </div>
        <Image
          src={imageSrc}
          alt="flag"
          className=""
          height={350}
          width={250}
        />
      </div>
    </div>
  );
};

export default Banner;
