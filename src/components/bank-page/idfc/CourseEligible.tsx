import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const CourseEligible = () => {


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Courses Eligible for     <span className='text-gradient'> IDFC First Bank</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Students opting for the following courses, whether in India or abroad, are eligible for an education loan from IDFC First Bank:</p>
            <div className="flex flex-col gap-6  ">
                <div className="grid grid-cols-1 gap-4 rounded-lg  md:p-6 p-3" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4">
                            <p><strong>Management Courses</strong> </p>
                            <div className="">
                                <p>→ Students can avail of education loans for MBA and other management programs at top institutes in India and abroad.</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Undergraduate & Postgraduate Degrees</strong></p>
                            <div className="">
                                <p>→ Education loans are available for a wide range of bachelor's and master's degree programs across recognized universities.</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p className=''><strong>Vocational & Skill-Based Courses</strong></p>
                            <div className="">
                                <p>→ Students pursuing certified vocational training or skill development programs can apply for tailored education loans.</p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs w-full">{text}</p>
                        </div>
                    ))}
                </div>

            </div>
            <p className='md:text-sm text-xs font-semibold'>→  Students can check whether they can avail of an education loan from IDFC First Bank for their preferred destination by going to their official website.</p>
        </div>
    );
};

export default CourseEligible;
