'use client'
import React, { useState, useEffect } from 'react';
import Heading from './Heading';
import { toolCategory } from '../../constants/homeConstant';
import PinkCircle from '../../../public/tools/Background-circles-pink.svg'
import BlueCircle from '../../../public/tools/Background-circle-blue.svg'
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import { useRouter } from 'next/navigation';
import 'react-alice-carousel/lib/alice-carousel.css';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

type Tool = {
    id: number;
    toolName: string;
    screenshotImage: string;
    styleClassName: string;
    icon: string;
    description: string;
    navigate: string;
    href?: string;
};

type ToolCategory = {
    [category: string]: {
        [toolName: string]: Tool;
    };
};

const typedToolCategory: ToolCategory = toolCategory as ToolCategory;

const responsive = {
    0: { items: 1 },
    767: { items: 1 },
    1024: { items: 2 },
    1400: { items: 2 }
};

const OurToolsNew: React.FC = () => {
    const toolCategories: string[] = Object.keys(typedToolCategory);
    const [selectedCategory, setSelectedCategory] = useState<string>(toolCategories[0]);

    const router = useRouter();
    // Use href for navigation
    const navigateTo = (href: string | undefined): void => {
        if (href) {
            router.push(href);
        }
    };

    useEffect(() => {
        const toolsInCategory = Object.keys(typedToolCategory[selectedCategory]);
    }, [selectedCategory]);

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
    };

    // Convert selectedCategoryTools to an array for mapping
    const selectedCategoryToolsObj = typedToolCategory[selectedCategory] || {};
    const selectedCategoryToolsArr: Tool[] = Object.values(selectedCategoryToolsObj);

    const carouselContent = selectedCategoryToolsArr.map((item) => (
        <div key={item.id} className={`mx-4 rounded-xl bg-white border z-10 relative max-w-full h-[320px] flex justify-between items-center gap-5 flex-col text-center py-8 px-4`} >
            <Image src={item.icon || "/default-icon.png"} alt={`${item.toolName} icons`} width={100} height={100} className='h-[100px]' />
            <div className='flex flex-col justify-center gap-6'>
                <a href={item.href}>
                    <h2
                        className='font-bold text-sm md:text-base lg:text-sm cursor-pointer hover:underline'
                    >
                        {item.toolName || 'Tool Name'}
                    </h2>
                </a>
                <span className='text-xs text-blue-300 '>{item.description || 'Description not available.'}</span>
            </div>
            <a href={item.href} className='w-full'>
                <button
                    // onClick={() => navigateTo(item.href)}
                    className='bg-custom-effect hover:scale-105 transition-custom py-2 px-6 rounded-lg w-full z-50  text-xs  text-white font-bold'
                >
                    Use Tool
                </button>
            </a>
        </div>
    ));

    return (
        <div className='px-4 py-10 md:p-20 bg-cover' style={{ backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1757159831/our_tools-bg_lm0opn.webp')" }} >
            <Heading startText='Our' endText='Tools' />
            <div>
                <div className='scroll-hide flex justify-between items-center gap-4 md:gap-10 mt-8 md:mt-16 mb-6 md:mb-11   overflow-scroll'>
                    {toolCategories.map((category) => (
                        <div
                            key={category}
                            className={`${selectedCategory === category ? "font-bold border-gradient !rounded-full" : 'font-normal rounded-full border border-secondary-50'} py-2 sm:py-4 px-4 min-w-[218px] rounded-full bg-white text-center text-sm sm:text-base cursor-pointer`}
                            onClick={() => handleCategoryChange(category)}
                        >
                            {category}
                        </div>
                    ))}
                </div>
                <div className='hidden md:grid lg:grid-cols-3 md:grid-cols-2 gap-y-6 gap-x-20 max-w-5xl mx-auto py-6'>
                    {selectedCategoryToolsArr.map((selectedToolData) => (
                        <div className={`rounded-xl bg-white border z-10 relative  w-[280px] h-[320px] flex justify-between items-center gap-5 flex-col text-center py-8 px-4`} style={{ boxShadow: '0 4px 24px 0 rgba(68, 121, 206, 0.24)' }}>
                            <Image src={selectedToolData.icon || "/default-icon.png"} alt={`${selectedToolData.toolName} icons`} width={100} height={100} className='h-[100px]' />
                            <div className='flex flex-col justify-center gap-6'>
                                <a href={selectedToolData.href}>
                                    <h2
                                        className='font-bold text-sm md:text-base lg:text-sm cursor-pointer hover:underline'
                                    >
                                        {selectedToolData.toolName || 'Tool Name'}
                                    </h2>
                                </a>
                                <span className='text-xs text-blue-300 '>{selectedToolData.description || 'Description not available.'}</span>
                            </div>
                            <a href={selectedToolData.href} className='w-full'>
                                <button
                                    // onClick={() => navigateTo(selectedToolData.href)}
                                    className='bg-custom-effect hover:scale-105 transition-custom py-2 px-6 rounded-lg w-full z-50 text-xs  text-white font-bold'
                                >
                                    Use Tool
                                </button>
                            </a>
                        </div>
                    ))}
                </div>
                <div className='md:hidden py-6 '>
                    <AliceCarousel
                        mouseTracking
                        items={carouselContent}
                        responsive={responsive}
                        infinite
                        disableButtonsControls={false}
                        disableDotsControls={true}
                        renderPrevButton={() => (
                            <button
                                className="absolute -bottom-10 xl:-bottom-20 md:-bottom-14 xl:left-10 md:left-4 bg-white  border border-gray-300 xl:w-20 xl:h-20 md:h-12 md:w-12 h-9 w-9 rounded-full flex items-center justify-center hover:bg-gray-100"
                            >
                                <ArrowBackIcon />
                            </button>
                        )}
                        renderNextButton={() => (
                            <button
                                className="absolute -bottom-10 xl:-bottom-20 md:-bottom-14 xl:left-40 md:left-24 left-14 bg-blue-500  border border-gray-300 xl:w-20 xl:h-20 md:h-12 md:w-12 h-9 w-9  rounded-full flex items-center justify-center hover:bg-blue-400"
                            >
                                <ArrowForwardIcon className='text-white' />
                            </button>
                        )}
                    />
                </div>
            </div>
        </div >
    );
}

export default OurToolsNew;