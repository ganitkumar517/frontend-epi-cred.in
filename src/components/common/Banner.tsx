import Image from 'next/image';
import React from 'react';

interface BannerProps {
  title: React.ReactNode;
  description: React.ReactNode;
  width?: string;
  height?: string;
  imageSrc: string; // Use a string to pass the path of the SVG image
}

const Banner: React.FC<BannerProps> = ({ title, description, imageSrc, width = '100%', height = 'auto' }) => {
  return (
    <div
      className="bg-white flex flex-col  py-10"
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
    >
      <div className="flex justify-center gap-10">
        <div className="space-y-5 mt-5">
          <h1 className="font-bold text-6xl text-gradient text-gradient">
            {title}
          </h1>
          <p className="text-normal text-[24px]">
            {description}
          </p>
        </div>
        <Image
          src={imageSrc}
          alt="flag"
          style={{ width, height }}
          height={350}
          width={250}
        />
      </div>
    </div>
  );
};

export default Banner;
