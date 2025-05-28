import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const CourseEligible = () => {


    return (
        <div className=' lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Courses Eligible for     <span className='text-gradient'>Bank of Baroda Education Loan</span>
            </h2>
            <p className='md:text-sm text-xs font-light  py-6'>Prodigy Finance offers funding for numerous courses, primarily for postgraduate students, such as master's, MBA, and professional courses. The courses that can be used as their education loans are offered by over 1,500 partner institutions globally in the disciplines of business, engineering, public policy, information systems, and more.</p>
            <div className="flex flex-col gap-6 mt-6 ">
                <div className="grid grid-cols-1 gap-4 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-sm text-xs font-normal'>Graduate Courses</p>
                    {[
                        <div className="flex flex-col gap-4 w-full">
                            <p><strong>Courses Eligible in India (under Baroda Gyan Scheme)</strong> </p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 md:max-w-full xl:pr-20 pr-0 justify-between">
                                <p>→ B.Tech / B.E.</p>
                                <p>→ MBBS / BDS / B.Sc. / B.Com. / B.A.</p>
                                <p>→ Hotel Management</p>
                                <p>→ Fashion Technology</p>
                                <p>→ Agriculture</p>
                                <p>→ Veterinary Science</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Postgraduate Courses</strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-full md:max-w-[502px] justify-between">
                                <p>→ M.Tech / M.E.</p>
                                <p>→ MBA / MCA / M.Sc. / M.A. / M.Com.</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Professional Courses</strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-full md:max-w-[810px] justify-between">
                                <p>→ CA / ICWA / CFA</p>
                                <p>→ Courses conducted by reputable institutions like IIMs, IITs, IISc, NITs, XLRI, ISB, etc. </p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs w-full">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-4 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-sm text-xs font-normal'>Courses Eligible Abroad (under Baroda Scholar Scheme)</p>
                    {[
                        <div className="flex flex-col gap-4">
                            <p><strong>Graduate and Postgraduate Degrees </strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 md:max-w-full xl:pr-20 pr-0 justify-between">
                                <p>→ STEM (Science, Technology, Engineering, Math)</p>
                                <p>→ Medicine / Pharmacy / Nursing</p>
                                <p>→ Management (MBA)</p>
                                <p>→ Law / Economics / Finance</p>
                                <p>→ Social Sciences</p>
                            </div>
                            <div className="flex items-center flex-wrap justify-between w-full gap-4 pr-6">
                                <p>→ Fine Arts</p>
                                <p>→ Doctoral Courses (Ph.D.)</p>
                                <p>→ Professional and Technical Diploma / Certificate Courses</p>
                                <p>→ From reputed foreign universities or institutes</p>

                            </div>
                        </div>,

                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs w-full">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    );
};

export default CourseEligible;
