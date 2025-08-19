import Grid from '@/components/common/Grid';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

// Define the props interface
interface CitiesBannerProps {
    title: string;
    desc: string;
    listItems: string[];
    button1Text: string;
    button2Text: string;
    rightImageSrc: string;
    rightImageAlt?: string;
    rightImageWidth?: number;
    rightImageHeight?: number;
    onButton1Click?: () => void;
    onButton2Click?: () => void;
    rightImageClassName?: string;
    showStudentLoan?: boolean;
}

const CitiesBanner: React.FC<CitiesBannerProps> = ({
    title,
    desc,
    listItems,
    button1Text,
    button2Text,
    rightImageSrc,
    rightImageAlt = 'banner',
    rightImageWidth = 650,
    rightImageHeight = 500,
    onButton1Click,
    onButton2Click,
    rightImageClassName,
    showStudentLoan = false
}) => {

    const router = useRouter();

    return (
        <div className="xl:h-[406px] h-[310px] relative ">
            {/* Grid Overlay */}
            <div className="w-full h-full absolute left-0 right-0 top-0 z-10 ">
                <Grid />
            </div>
            {/* Main Content */}
            <div className="flex justify-between  items-center z-20">
                {/* Left Section: Text and Buttons */}
                <div className="xl:pl-24 md:pl-12 pl-4 flex flex-col xl:gap-5 gap-4 mt-7 z-30">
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
                    <h1 className=" lg:text-4xl md:text-2xl text-gradient font-bold">{title}</h1>
                    <p className='lg:text-base md:text-sm text-xs font-normal'>{desc}</p>
                    <ul className="grid grid-cols-1 xl:gap-6  gap-4 xl:text-base text-sm">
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
                    <div className="flex mxs:gap-8 gap-4  mt-2 lg:mt-4 z-30">
                        <button onClick={onButton1Click} className="shin bg-white border-gradient xs:text-base text-sm p-2 w-[130px] xs:w-[160px] lg:w-[200px] rounded-lg font-bold hover:scale-105 transition-custom text-nowrap cursor-pointer">
                            <div className="text-gradient">{button1Text}</div>
                        </button>
                        <a
                            href="#form"
                        >
                            <button onClick={onButton2Click} className="shin bg-custom-effect p-2 xs:text-base text-sm xs:w-[160px] w-[130px] lg:w-full lg:min-w-[200px] px-6 rounded-lg text-white font-bold hover:scale-105 transition-custom cursor-pointer">
                                {button2Text}
                            </button>
                        </a>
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

export default CitiesBanner;