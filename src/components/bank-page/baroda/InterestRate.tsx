import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const InterestRate = () => {


    return (
        <div className='m lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                <span className='text-gradient'>Bank of Baroda Education Loan:</span> Interest Rate Breakdown
            </h2>

            <div className="flex flex-col gap-6 mt-6 ">
                <div className="grid grid-cols-1   gap-4 rounded-lg border-l-4 border-[#07007D] p-6" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-sm text-xs font-normal'>Baroda Gyan (Higher Education in India)</p>
                    {[
                        <p><strong>Loan Amount up to ₹7.5 lakh:</strong>  10.90% per annum </p>,
                        <p><strong>Loan Amount above ₹7.5 lakh: </strong>10.80% per annum</p>,
                        <p><strong>Special Rate for Children of Defence Personnel:</strong>   10.00% per annum</p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-4 rounded-lg border-l-4 border-[#07007D] p-6" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-sm text-xs font-normal'>Baroda Scholar (Overseas Education)</p>
                    {[
                        <div className="flex flex-col gap-4">
                            <p><strong>Floating Rates:</strong> Education loan to Premier Institution in Abroad (specified in the list of Premier Institutions)</p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-[584px] justify-between">
                                <p>→ <strong>Abroad:</strong> 9.45%</p>
                                <p>→ <strong>Abroad (For Canada):</strong> 9.45%</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Education loan to NON-Premier Institution in Abroad (which are not specified in the list of Premier Institutions):</strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-[557px] justify-between">
                                <p>→ <strong>Up to 7.50 lakhs:</strong> 10.90%</p>
                                <p>→ <strong>Above 7.50 lakhs:</strong>  9.95%</p>
                            </div>
                            <p>→ <strong>Special rate of interest for Children of defence personnel Under the Baroda Yodha Education Loan Scheme: 9.95%</strong> </p>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p className='max-w-[600px] w-full'><strong>Abroad (for CANADA):</strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-[593px] justify-between">
                                <p>→ <strong>Up to 7.50 lakhs:</strong> 10.90%</p>
                                <p>→ <strong>Above Rs 7.50 lakh:</strong> 11.45%%</p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs w-full">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-4 rounded-lg border-l-4 border-[#07007D] p-6" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    <p className='md:text-sm text-xs font-normal'>Baroda Education Loan for Premier Institutions (India) </p>
                    {[
                        <div className="flex flex-col gap-4">
                            <p><strong>Category AA: </strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-[590px] w-full justify-between">
                                <p><strong>→ Floating Rate: </strong> 7.90% per annum %</p>
                                <p><strong>→ Fixed Rate: </strong> 9.90% per annum</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Category A: </strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-[600px] w-full justify-between">
                                <p><strong>→ Floating Rate: </strong> 8.20% per annum %</p>
                                <p><strong>→ Fixed Rate: </strong> 10.20% per annum</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Category B: </strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-[940px] w-full justify-between">
                                <p><strong>→ Floating Rate: </strong> 9.50% per annum %</p>
                                <p><strong>→ Fixed Rate: </strong> 11.40% per annum (up to ₹7.5 lakh), 11.70% per annum (above ₹7.5 lakh)</p>
                            </div>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Category B: </strong></p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-[940px] w-full justify-between">
                                <p><strong>→ Floating Rate: </strong> 9.70% per annum %</p>
                                <p><strong>→ Fixed Rate: </strong> 11.40% per annum (up to ₹7.5 lakh), 11.70% per annum (above ₹7.5 lakh)</p>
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
            <div className='mt-12 flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-8'>
                <div>
                    <p className='md:text-base text-xs font-bold py-4'>Get Your Education Loan Without Any Struggle</p>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[800px] text-center md:text-left'>
                        Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
                    </p>
                </div>
                <a href='#form'>
                    <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                        <p
                            className='font-bold text-center text-gradient '

                        >
                            Click Here
                        </p>
                    </button>
                </a>
            </div>
        </div>
    );
};

export default InterestRate;
