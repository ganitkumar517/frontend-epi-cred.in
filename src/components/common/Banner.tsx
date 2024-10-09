import Image from 'next/image';
import React from 'react';

interface BannerProps {
  title: React.ReactNode;
  description: React.ReactNode;
  imageSrc: string;
}

const Banner: React.FC<BannerProps> = ({ title, description, imageSrc }) => {
  return (
    <div
      className="bg-white flex flex-col py-10"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <div className="flex justify-between  md:px-28 px-4 items-start">
        <div className="space-y-5 mt-5">
          <h1 className="font-bold lg:text-6xl sm:text-4xl text-2xl text-gradient text-gradient">
            {title}
          </h1>
          <p className="lg:text-2xl sm:text-lg text-sm">
            {description}
          </p>
        </div>
        <Image
          src={imageSrc}
          alt="flag"
          width={500}
          height={500}
          className="
              w-28 h-28
              sm:w-56 sm:h-56
              md:w-64 md:h-64
              lg:w-72 lg:h-72
              xl:w-80 xl:h-80
            "
        />
      </div>
    </div>
  );
};

export default Banner;
