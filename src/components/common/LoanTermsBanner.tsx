import Grid from '@/components/common/Grid';
import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

// Define the props interface
interface LoanTermBannerProps {
    title: string;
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
}

const LoanTermBanner: React.FC<LoanTermBannerProps> = ({
    title,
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

}) => {

    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleButton2Click = () => {
        if (onButton2Click) {
            onButton2Click();
        } else {
            setIsDialogOpen(true);
        }
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const getPrizeFromUrl = () => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname;
            const segments = path.split('/').filter(segment => segment);
            return segments[segments.length - 1] || 'fallback-prize';
        }
        return 'fallback-prize';
    };

    return (
        <div className="xl:h-[406px] h-[310px] relative ">
            <div className="flex justify-between lg:px-20 md:px-10 px-4  items-center z-20">
                {/* Left Section: Text and Buttons */}
                <div className=" flex flex-col xl:gap-10 gap-4 mt-3 z-30">
                    <div className='flex items-center xs:gap-1.5 gap-1 ' >
                        <HomeOutlinedIcon className="text-[#DA00FF] cursor-pointer" onClick={() => router.push('/')} />
                        <span className="text-[#02347D]">{'>'}</span>
                        <span className="text-[#02347D] lg:text-base md:text-sm text-xs cursor-pointer hover:underline whitespace-nowrap" onClick={() => router.push('/education-loan')}>Student Loan</span>
                        <span className="text-[#02347D]">{'>'}</span>
                        <span className="text-black lg:text-base md:text-sm text-xs max-w-[200px] truncate">{title}</span>
                    </div>
                    <h1 className=" lg:text-4xl md:text-2xl text-gradient font-bold">{title}</h1>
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
                    <div className="flex mxs:gap-8 gap-4  mt-2 lg:mt-4 z-30">
                        <button onClick={onButton1Click} className="shin bg-white border-gradient xs:text-base text-sm p-2 w-[130px] xs:w-[160px] lg:w-[200px] rounded-lg font-bold hover:scale-105 transition-custom text-nowrap cursor-pointer">
                            <div className="text-gradient">{button1Text}</div>
                        </button>
                        <a href='#form'>
                            <button onClick={handleButton2Click} className="shin bg-custom-effect p-2 xs:text-base text-sm xs:w-[160px] w-[130px] lg:w-[200px] rounded-lg text-white font-bold hover:scale-105 transition-custom cursor-pointer">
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

            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />

        </div>
    );
};

export default LoanTermBanner;