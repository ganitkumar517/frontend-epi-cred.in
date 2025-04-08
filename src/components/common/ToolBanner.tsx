import Grid from '@/components/common/Grid';
import React from 'react';
import Image from 'next/image';

// Define the props interface
interface ToolBannerProps {
  title: string;
  listItems: string[];
  button1Text: string;
  rightImageSrc: string;
  rightImageAlt?: string;
  rightImageWidth?: number;
  rightImageHeight?: number;
  absoluteImageSrc: string;
  absoluteImageAlt?: string;
  absoluteImageWidth?: number;
  absoluteImageHeight?: number;
}

const ToolBanner: React.FC<ToolBannerProps> = ({
  title,
  listItems,
  button1Text,
  rightImageSrc,
  rightImageAlt = 'banner',
  rightImageWidth = 650,
  rightImageHeight = 500,
  absoluteImageSrc,
  absoluteImageAlt = 'background',
  absoluteImageWidth = 650,
  absoluteImageHeight = 500,
}) => {
  return (
    <div className="h-[430px] relative ">
      {/* Grid Overlay */}
      <div className="w-full h-full absolute left-0 right-0 top-0 z-10 ">
        <Grid />
      </div>

      {/* Absolute Background Image */}
      <Image
        src={absoluteImageSrc}
        alt={absoluteImageAlt}
        width={absoluteImageWidth}
        height={absoluteImageHeight}
        className="-z-10 absolute top-6 left-36"
      />

      {/* Main Content */}
      <div className="flex justify-between items-center z-20">
        {/* Left Section: Text and Buttons */}
        <div className="pl-24 flex flex-col gap-10">
          <p className="text-5xl text-gradient font-bold">{title}</p>
          <ul className="grid lg:grid-cols-2 gap-6 text-base">
            {listItems.map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <Image
                  src="/refer-earn/check-box.png"
                  alt="check-box"
                  width={18}
                  height={18}
                />
                {item}
              </li>
            ))}
          </ul>
          <div className=" mt-4">
          <button className="shin bg-custom-effect p-2 w-[160px] sm:w-[200px] rounded-lg text-white font-bold hover:scale-105 transition-custom">
              {button1Text}
            </button>
          </div>
        </div>

       
        <Image
          src={rightImageSrc}
          alt={rightImageAlt}
          width={rightImageWidth}
          height={rightImageHeight}
          className="z-20"
        />
      </div>
     
    </div>
  );
};

export default ToolBanner;