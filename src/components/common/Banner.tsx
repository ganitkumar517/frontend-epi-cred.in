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
      style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex justify-between items-center lg:px-16 px-8'>
        <div className='flex flex-col gap-4'>
          <h1 className='font-bold text-2xl md:text-4xl lg:text-5xl text-gradient h-10 lg:h-14'> {title}</h1>
          <p className='lg:text-2xl md:text-base text-xs py-2 lg:py-8 text-justify lg:max-w-[500px] md:max-w-[300px] max-w-[180px]'>
            {description}
          </p>
        </div>
        <div className="flex justify-center">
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
    </div>
  );
};

export default Banner;

