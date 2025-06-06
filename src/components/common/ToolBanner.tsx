import Grid from '@/components/common/Grid';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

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
  onButton1Click?: () => void;
  rightImageClassName?: string;
  absoluteImageClassName?: string;
  showStudentLoan?: boolean;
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
  onButton1Click,
  rightImageClassName,
  absoluteImageClassName,
  showStudentLoan = false
}) => {
  const router = useRouter();
  return (
    <div className="xl:h-[430px] h-[300px] relative ">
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
        className={`absolute top-14 left-20 -z-10  ${absoluteImageClassName || ''}`}
      />

      {/* Main Content */}
      <div className="flex justify-between items-center z-20">
        {/* Left Section: Text and Buttons */}
        <div className="xl:pl-24 md:pl-12 pl-4 flex flex-col xl:gap-10 gap-4 mt-7 z-30">
          <div className='flex items-center gap-1.5 ' >
            <HomeOutlinedIcon className="text-[#DA00FF] cursor-pointer" onClick={() => router.push('/')} />
            <span className="text-[#02347D]">{'>'}</span>
            {showStudentLoan && (
              <>
                <span className="text-[#02347D] lg:text-base md:text-sm text-xs cursor-pointer hover:underline" onClick={() => router.push('/education-loan')}>Student Loan</span>
                <span className="text-[#02347D]">{'>'}</span>
              </>
            )}
            <span className="text-[#02347D] lg:text-base md:text-sm text-xs">{title}</span>
          </div>
          <h1 className="xl:text-5xl lg:text-4xl md:text-2xl text-xl text-gradient font-bold">{title}</h1>
          <ul className="grid lg:grid-cols-2 xl:gap-6  gap-4 xl:text-base text-sm">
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
          <div className=" mt-4 z-30">
            <button onClick={onButton1Click} className="shin bg-custom-effect p-2 w-[160px] sm:w-[200px] rounded-lg text-white font-bold hover:scale-105 transition-custom cursor-pointer">
              {button1Text}
            </button>
          </div>
        </div>


        <Image
          src={rightImageSrc}
          alt={rightImageAlt}
          width={rightImageWidth}
          height={rightImageHeight}
          className={` z-20 ${rightImageClassName || ''}`}
        />
      </div>

    </div>
  );
};

export default ToolBanner;