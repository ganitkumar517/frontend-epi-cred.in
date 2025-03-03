import Image from 'next/image';
import React from 'react';

interface BannerProps {
  title: React.ReactNode;
  description: React.ReactNode;
  imageSrc: string;
}

const Banner: React.FC<BannerProps> = ({ title, description, imageSrc }) => {
  return (
    <div className="bg-white flex flex-col py-10"
      style={{ backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg" }}>
      <div className="flex flex-col sm:flex-row-reverse justify-between items-center lg:px-16 sm:px-8 px-6">
        {/* Image First on Mobile, Right on Tablet/Desktop */}
        <div className="flex justify-center mb-4 md:mb-0">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
            <Image
              src={imageSrc}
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
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-6xl text-gradient pb-3">
            {title}
          </h1>
          <p className="lg:text-2xl text-base  py-2 lg:py-8 text-justify lg:max-w-[500px] sm:max-w-[300px]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Banner;

