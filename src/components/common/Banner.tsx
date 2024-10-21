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
      {/* <div className='md:flex justify-between items-center lg:px-16 sm:px-8 px-6'>
        <div className='flex flex-col md:gap-4'>
          <h1 className='font-bold text-2xl md:text-4xl lg:text-5xl text-gradient h-10 lg:h-14'> {title}</h1>
          <p className='lg:text-2xl text-[#020238] md:text-base text-xs py-2 lg:py-8 text-justify lg:max-w-[500px] md:max-w-[300px] '>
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
             
              w-56 sm:h-56
              md:w-64 md:h-64
              lg:w-72 lg:h-72
              xl:w-80 xl:h-80
            "
          />
        </div>
      </div> */}
      <div className="flex flex-col sm:flex-row-reverse justify-between items-center lg:px-16 sm:px-8 px-6">
  {/* Image First on Mobile, Right on Tablet/Desktop */}
  <div className="flex justify-center mb-4 md:mb-0">
    <Image
      src={imageSrc}
      alt="flag"
      width={500}
      height={500}
      className="
        w-56 sm:h-56
        md:w-64 md:h-64
        lg:w-72 lg:h-72
        xl:w-80 xl:h-80
      "
    />
  </div>

  {/* Title and Description */}
  <div className="flex flex-col sm:gap-4">
    <h1 className="font-bold text-3xl sm:text-4xl lg:text-6xl text-gradient h-10 lg:h-14">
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

