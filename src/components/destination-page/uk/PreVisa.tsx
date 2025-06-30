import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const PreVisa = () => {


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Pre Visa Loan       <span className='text-gradient'> Disbursement / Sanction Letter</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Sanction Letter or Pre visa loan disbursement letter is issued by the lender (Bank/ NBFC) before the Student Visa application. It signifies that the loan amount approved but the funds not allocated till the visa does not grant.</p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                <span className='text-gradient'> Courses and Universities </span> Covered
            </h2>
            <p className='md:text-sm text-xs font-light'>Most banks and NBFCs approve education loans for studying in the UK. Lenders usually verify the recognition status of the university and require confirmation of admission. You can easily check whether your chosen university is recognized for loan purposes. Below are the types of courses typically covered for UK education loans: </p>
            <div className="flex flex-col gap-6 ">
                <div className="grid grid-cols-1 gap-4 rounded-lg  md:p-4 p-2" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4 font-semibold">
                            <p><strong>Undergraduate Programs</strong> </p>
                            <div className="flex xl:flex-row flex-col items-start  gap-4 max-w-full  justify-between">
                                <p><strong>→ Bachelor of Arts </strong ></p>
                                <p><strong>→ Bachelor of Science </strong></p>
                                <p><strong>→ Bachelor of Engineering</strong></p>
                                <p><strong>→ Bachelor of Laws</strong></p>
                                <p><strong>→ MBBS</strong></p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-4 rounded-lg  md:p-4 p-2" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4 font-semibold">
                            <p><strong>Postgraduate Courses</strong> </p>
                            <div className="flex xl:flex-row flex-col items-start  gap-2 max-w-full  justify-between">
                                <p><strong>→ Master of Science (MS)</strong ></p>
                                <p><strong>→ Master of Arts (MA)</strong></p>
                                <p><strong>→ Master of Business Administration (MBA)</strong></p>
                                <p><strong>→ Master of Laws (LLM)</strong></p>
                                <p><strong>→ Master's in Finance / Accounting / Economics / Management</strong></p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-4 rounded-lg  md:p-4 p-2" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4 font-semibold">
                            <p>Doctoral and Professional Courses</p>
                            <div className="flex xl:flex-row flex-col items-start xl:gap-6 gap-4">
                                <p>→ Associate of Charted Certified Accountants.</p>
                                <p>→ Doctorate in Engineering, Science, Management, Social Sciences etc.</p>
                                <p>→ Chartered Financial Analyst</p>
                            </div>
                            <div className="flex xl:flex-row flex-col items-start xl:gap-6 gap-4">
                                <p>→ Architecture</p>
                                <p>→ Fashion Design, Fine Arts </p>
                                <p>→ Media and Communication</p>
                                <p>→ Data Science, Artificial Intelligence and Cyber Security</p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF]md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* <div className='mt-12 flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                <div>
                    <p className='md:text-base text-xs font-bold py-4'>Get Your Education Loan Without Any Struggle</p>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[800px] text-center md:text-left'>
                        Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
                    </p>
                </div>
                <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient '

                    >
                        Click Here
                    </p>
                </button>
            </div> */}
        </div>
    );
};

export default PreVisa;
