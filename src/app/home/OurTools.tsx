'use client'
import React, { useState } from 'react';
import Heading from './Heading';
import { toolCategory } from './constant';
import ToolScreenShot from '../../../public/tools/tool-ss.svg'
import ExpertIcon from '../../../public/tools/expert-icon.svg'
import Image from 'next/image';

const OurTools: React.FC = () => {
    const toolCategories = Object.keys(toolCategory)
    const [selectedCategories, setSelectedCategories] = useState(toolCategories[0])
    const [selectedTool, setSelectedTool] = useState(Object.keys(toolCategory[Object.keys(toolCategory)[0]])[0])
    return (
        <div className='p-20' style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }} >
            <Heading startText='Our' endText='tools' />
            <div>
                <div className='flex justify-between items-center gap-10 mt-16 mb-11 wow animate__animated animate__fadeInUp'>
                    {toolCategories.map((ele) => (
                        <div className={`${selectedCategories === ele ? "border-2 border-success-200" : 'border border-[#E6E6E6]'}  py-4 min-w-[218px] rounded-lg text-center bg-white font-bold text-base cursor-pointer`} onClick={() => setSelectedCategories(ele)}>{ele}</div>
                    ))}
                </div>
                <div className='flex gap-16 items-center justify-between wow animate__animated animate__fadeInUp'>
                    <div className='flex flex-col gap-10 border border-[#097D2A] rounded-lg bg-[#EDFFE3] pt-28 pb-7 px-5 w-[218px] min-h-[582px]'>
                        {Object.keys(toolCategory[selectedCategories]).map((ele) => (
                            <div className={`${selectedTool === ele ? "border-4 border-purple-700" : ""} min-h-10 py-1 text-center bg-[#097D2A] text-white rounded-lg text-base cursor-pointer wow animate__animated animate__fadeInUp`} onClick={() => setSelectedTool(ele)}>{ele}</div>
                        ))}
                    </div>
                    <div className='relative'>
                        <div className='rounded-[32px] w-[350px] h-[400px] flex justify-between items-center flex-col text-center pt-32 pb-11' style={{ background: "linear-gradient(180deg, rgba(52, 205, 29, 0.2) 0%, rgba(23, 216, 133, 0.2) 100%)", border: "1px solid #E6E6E6" }}>
                            <div className='flex flex-col gap-6' >
                                <h5 className='font-bold text-3xl wow animate__animated animate__fadeInUp'>GPA Calculator</h5>
                                <span className='text-xl wow animate__animated animate__fadeInUp'>Calculate your GPA with easy steps. </span>
                            </div>
                            <button className='shin bg-custom-effect py-3 px-6 rounded-lg w-44 wow animate__animated animate__fadeInUp'>Calculate</button>
                        </div>
                        <div className='w-36 h-36 flex justify-center items-center bg-white border border-solid rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 '>
                            <Image src={ExpertIcon} alt='icon' />
                        </div>
                    </div>
                    <div className='border wow animate__animated animate__fadeInUp'>
                        <Image src={ToolScreenShot} alt="screen-shot" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OurTools;
