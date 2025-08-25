'use client'
import React, { useState, useEffect } from 'react';
import Heading from './Heading';
import { toolCategory } from '../../constants/homeConstant';
import ToolScreenShot from '../../../public/tools/tool-ss.svg';
import PinkCircle from '../../../public/tools/Background-circles-pink.svg'
import BlueCircle from '../../../public/tools/Background-circle-blue.svg'
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import { useRouter } from 'next/navigation';
import 'react-alice-carousel/lib/alice-carousel.css';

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

const OurTools: React.FC = () => {
    const toolCategories: string[] = Object.keys(typedToolCategory);
    const [selectedCategory, setSelectedCategory] = useState<string>(toolCategories[0]);
    const [selectedTool, setSelectedTool] = useState<string>('');

    const router = useRouter();
    // Use href for navigation
    const navigateTo = (href: string | undefined): void => {
        if (href) {
            router.push(href);
        }
    };

    useEffect(() => {
        const toolsInCategory = Object.keys(typedToolCategory[selectedCategory]);
        if (toolsInCategory.length > 0) {
            setSelectedTool(toolsInCategory[0]);
        }
    }, [selectedCategory]);

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
    };

    const handleToolChange = (tool: string) => {
        setSelectedTool(tool);
    };

    const selectedCategoryTools = typedToolCategory[selectedCategory] || {};
    const selectedToolData = selectedCategoryTools[selectedTool] || {};

    const carouselContent = Object.entries(selectedCategoryTools).map(([toolKey, item]) => (
        <div key={item.id} className='overflow-hidden w-full flex justify-center items-center pt-20'>
            <div className='relative  bg-white w-[275px] h-[300px] md:w-[350px] md:h-[300px] lg:w-[400px] lg:h-[350px]'>
                <div className={`rounded-[32px] border ${item.id % 2 === 0 ? "border-[#4479CE]" : "border-[#DA00FF]"} w-full h-full flex justify-between items-center flex-col text-center pt-28 pb-6`}>
                    <div className='flex flex-col gap-4 sm:gap-6'>
                        <h2
                            className='font-bold text-base sm:text-xl lg:text-2xl cursor-pointer'
                            onClick={() => navigateTo(item.href)}
                        >
                            {item.toolName || 'Tool Name'}
                        </h2>
                        <span className='text-xs sm:text-sm lg:text-base mx-2 sm:mx-3  '>{item.description || 'Description not available.'}</span>
                    </div>
                    <button
                        onClick={() => navigateTo(item.href)}
                        className='bg-custom-effect hover:scale-105 transition-custom py-2 sm:py-3 px-4 sm:px-6 rounded-lg w-32 sm:w-44 z-50   text-white font-bold text-xs sm:text-sm lg:text-base'
                    >
                        Use Tool
                    </button>
                </div>
                <div className='w-36 h-36 p-2 flex justify-center items-center bg-white border-gradient !rounded-full absolute top-1 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                    <Image src={item.icon || "/default-icon.png"} alt='icon' width={88} height={88} />
                </div>
                <div >
                    <Image src={item.id % 2 === 0 ? BlueCircle : PinkCircle} alt={item.toolName} className='absolute bottom-0 overflow-hidden rounded-[35px]' />
                </div>
            </div>
        </div>
    ));

    return (
        <div className='p-6 sm:p-10 md:p-20 bg-cover' style={{ backgroundImage: "url('/image/HowItWorkBackground.webp')" }} >
            <Heading startText='Our' endText='Tools' />
            <div>
                <div className='scroll-hide flex justify-between items-center gap-4 md:gap-10 mt-8 md:mt-16 mb-6 md:mb-11   overflow-scroll'>
                    {toolCategories.map((category) => (
                        <div
                            key={category}
                            className={`${selectedCategory === category ? "text-white font-bold" : 'border border-[#E6E6E6]'} py-2 sm:py-4 px-4 min-w-[218px] rounded-full bg-white text-center text-sm sm:text-base cursor-pointer`}
                            onClick={() => handleCategoryChange(category)}
                            style={{ background: selectedCategory === category ? "linear-gradient(180deg, #390342 0%, #021339 100%)" : "" }}
                        >
                            {category}
                        </div>
                    ))}
                </div>
                <div className='hidden xl:flex lg:flex flex-col md:flex-row gap-4 md:gap-16 items-center justify-between  '>
                    <div className='rounded-3xl py-8 md:py-16 px-3 sm:px-5 w-full md:w-[218px] min-h-[300px] md:min-h-[557px]' style={{ background: "linear-gradient(180deg, #390342 0%, #021339 100%)" }}>
                        <div className='flex flex-col gap-4 sm:gap-10'>
                            {Object.keys(selectedCategoryTools).map((tool) => (
                                <div
                                    key={tool}
                                    className={`${selectedTool === tool ? "border-2 border-[#DA00FF] font-bold" : "border border-[#4479CE]"} align-middle py-2 sm:py-2.5 text-center text-white rounded-lg text-xs cursor-pointer  `}
                                    onClick={() => handleToolChange(tool)}
                                >
                                    {tool}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='relative bg-white'>
                        <div className={`rounded-[32px] border z-10 relative ${selectedToolData.id % 2 === 0 ? "border-[#4479CE]" : "border-[#DA00FF]"} w-[350px] h-[400px] flex justify-between items-center flex-col text-center pt-32 pb-11`} >
                            <div className='flex flex-col gap-6'>
                                <h2
                                    className='font-bold text-2xl cursor-pointer hover:underline'
                                    onClick={() => navigateTo(selectedToolData.href)}
                                >
                                    {selectedToolData.toolName || 'Tool Name'}
                                </h2>
                                <span className='text-base mx-3  '>{selectedToolData.description || 'Description not available.'}</span>
                            </div>
                            <button
                                onClick={() => navigateTo(selectedToolData.href)}
                                className='bg-custom-effect hover:scale-105 transition-custom py-3 px-6 rounded-lg w-44 z-50   text-white font-bold'
                            >
                                Use Tool
                            </button>
                        </div>
                        <div className='w-36 h-36 flex justify-center items-center bg-white border-gradient !rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10'>
                            <Image src={selectedToolData.icon || "/default-icon.png"} alt={`${selectedToolData.toolName} icons`} width={86} height={100} />
                        </div>
                        <div className='absolute bottom-0 overflow-hidden rounded-[35px] '>
                            <Image src={selectedToolData.id % 2 === 0 ? BlueCircle : PinkCircle} alt={selectedToolData.toolName} />
                        </div>
                    </div>
                    <div className='border  '>
                        <Image src={selectedToolData.screenshotImage} onClick={() => navigateTo(selectedToolData.href)} alt={`${selectedToolData.toolName} Screen-shot`} width={590} height={460} />
                    </div>
                </div>
                <div className='xl:hidden lg:hidden'>
                    <AliceCarousel
                        mouseTracking
                        items={carouselContent}
                        responsive={responsive}
                        infinite
                        disableButtonsControls={true}
                    />
                </div>
            </div>
        </div>
    );
}

export default OurTools;