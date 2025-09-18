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
    backgroundImageSrc?: string;
    backgroundAlt?: string;
}

const CitiesBanner: React.FC<CitiesBannerProps> = ({
    title,
    desc,
    listItems,
    rightImageSrc,
    rightImageAlt = 'banner',
    onButton1Click,
    onButton2Click,
    showStudentLoan = false,
    backgroundImageSrc,
    backgroundAlt
}) => {

    const router = useRouter();

    return (
        <div className="xl:h-[406px] h-[340px] lg:h-[310px] relative ">
            {/* Background Image with 50% opacity */}
            {backgroundImageSrc && (
                <div className="w-full h-full absolute left-0 right-0 top-0 z-10">
                    <Image
                        src={backgroundImageSrc}
                        alt={backgroundAlt || ""}
                        fill
                        className="object-cover opacity-20"
                    />
                </div>
            )}
            {/* White background overlay with 70% opacity */}
            <div
                className="w-full h-full absolute left-0 right-0 top-0 "
                style={{ backgroundColor: '#FFFFFF', opacity: 0.7 }}
            ></div>
            {/* Main Content */}
            <div className="flex justify-between  items-center lg:px-20 md:px-10 px-4 ">
                {/* Left Section: Text and Buttons */}
                <div className=" flex flex-col xl:gap-5 gap-2 mt-5 xl:mt-7 z-30" >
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
                    <h1 className=" lg:text-4xl md:text-2xl text-xl text-gradient font-bold h-12">{title}</h1>
                    <p className='lg:text-base xs:text-sm text-xs  font-normal'>{desc}</p>
                    <ul className="grid grid-cols-1 xl:gap-6  gap-4 xl:text-base xs:text-sm text-xs">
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
                    <div className="flex lg:flex-row flex-col lg:gap-8 gap-4  mt-2 xl:mt-4 ">
                        <button
                            onClick={onButton1Click}
                            className="shin bg-custom-effect xl:p-4 p-2  text-sm w-full  lg:w-[250px]   rounded-lg text-white font-bold hover:scale-105 transition-custom cursor-pointer"

                        >
                            Check your study loan eligibility
                        </button>
                        <a
                            href="#form"
                        >
                            <button onClick={onButton2Click} className="shin border-gradient bg-transparent text-sm xl:p-4 p-2 w-full lg:w-[250px] rounded-lg font-bold hover:scale-105 transition-custom text-nowrap cursor-pointer" >
                                <div className="text-gradient">Secure My Education Loan</div>
                            </button>
                        </a>
                    </div>
                </div>


                <Image
                    src={rightImageSrc}
                    alt={rightImageAlt}
                    width={530}
                    height={380}
                    className="z-20 hidden md:block xl:mt-6 w-[300px] lg:w-[400px] xl:w-[530px] h-full "
                />

            </div>

        </div>
    );
};

export default CitiesBanner;