import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Explore = () => {


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Explore Different Types of      <span className='text-gradient'> Education Loans by IDFC First Bank</span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Before opting for an education loan from IDFC First Bank, students need to assess their financial conditions to structure the best possible loan terms suited to their unique needs.  </p>
            <p className='md:text-sm text-xs font-light'>Students can choose between a secured and an unsecured education loan, depending on whether or not they can put up any security or collateral with the bank. </p>
            <div className="flex flex-col gap-6 ">
                <div className="grid grid-cols-1 gap-4 rounded-lg border-l-4 border-[#07007D] md:p-4 p-3" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4">
                            <p><strong className='font-bold'>Secured Loan: </strong> For a secured loan students need to put up some collateral or security. As a collateral students can put up tangible/immovable property or liquid/intangible property. The following are the collateral accepted by IDFC First Bank for a secured education loan:</p>
                            <div className="flex xl:flex-row flex-col items-start  gap-4 max-w-full  justify-between">
                                <p><strong>→ Real estate properties, such as houses, flats, and commercial properties (office buildings, shops).</strong ></p>
                                <p><strong>→ Fixed Deposits (FDs) </strong></p>
                                <p><strong>→ Residential lands</strong></p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF] mt-0.5 w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-4 rounded-lg border-l-4 border-[#07007D] md:p-4 p-3" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4">
                            <p><strong className='font-bold'>Unsecured Loan: </strong> For an unsecured loan, students do not need to put up any collateral or security. The education loan is provided against the borrower’s creditworthiness and their future employability.</p>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start md:gap-4 gap-2 font-light">
                            <CheckCircleIcon className="text-[#0066FF] mt-0.5 w-5 h-5" />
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

export default Explore;
