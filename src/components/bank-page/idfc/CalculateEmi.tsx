'use client';
import React from 'react';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const cardData = [
    {
        id: 1,
        toolName: 'Interest Calculator',
        description: 'Calculate interest rates for loans or investments.',
        icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_1000,c_scale,q_auto:best,f_auto/v1/tools/our-tools/xovtj5romhv6jev7eyxj',
    },
    {
        id: 2,
        toolName: 'EMI Calculator',
        description: 'Calculate your EMI  for loans or investments.',
        icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_1000,c_scale,q_auto:best,f_auto/v1/tools/our-tools/m339p7wzirrmavp4cfgs',
    },
    {
        id: 3,
        toolName: 'Loan Repayment Calculator',
        description: 'Plan your loan repayment schedule.',
        icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_1000,c_scale,q_auto:best,f_auto/v1/tools/our-tools/sznfdyvy4vmqu0ltk9gx',
    },
];

const BlueCircle = '/tools/Background-circle-blue.svg';
const PinkCircle = '/tools/Background-circles-pink.svg';

const CalculateEmi = () => {
    const navigateTo = (toolName: string) => {
        console.log(`Navigating to ${toolName}`);
        // Your navigation logic here (e.g., router.push or window.location)
    };

    const desktopCard = (card: typeof cardData[0]) => (
        <div key={card.id} className="relative bg-white">
            <div className={`rounded-[32px] border z-10 relative ${card.id % 2 === 0 ? 'border-[#4479CE]' : 'border-[#DA00FF]'} w-[350px] h-[400px] flex justify-between items-center flex-col text-center pt-32 pb-11`}>
                <div className="flex flex-col gap-6">
                    <h5 className="font-bold text-2xl">{card.toolName}</h5>
                    <span className="text-base mx-3">{card.description}</span>
                </div>
                <button
                    onClick={() => navigateTo(card.toolName)}
                    className="bg-custom-effect hover:scale-105 transition-custom py-3 px-6 rounded-lg w-44 z-50 text-white font-bold"
                >
                    Calculate
                </button>
            </div>

            <div className="w-36 h-36 flex justify-center items-center bg-white border-gradient !rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <Image src={card.icon} alt={`${card.toolName} icon`} width={86} height={100} />
            </div>

            <div className="absolute bottom-0 overflow-hidden rounded-[35px]">
                <Image src={card.id % 2 === 0 ? BlueCircle : PinkCircle} alt="circle" width={350} height={100} />
            </div>
        </div>
    );

    const mobileCarouselCard = (item: typeof cardData[0]) => (
        <div key={item.id} className='overflow-hidden w-full flex justify-center items-center pt-20'>
            <div className='relative bg-white w-[275px] h-[300px] md:w-[350px] md:h-[300px] lg:w-[400px] lg:h-[350px]'>
                <div className={`rounded-[32px] border ${item.id % 2 === 0 ? "border-[#4479CE]" : "border-[#DA00FF]"} w-full h-full flex justify-between items-center flex-col text-center pt-28 pb-6`}>
                    <div className='flex flex-col gap-4 sm:gap-6'>
                        <h3 className='font-bold text-base sm:text-xl lg:text-2xl'>{item.toolName}</h3>
                        <span className='text-xs sm:text-sm lg:text-base mx-2 sm:mx-3'>{item.description}</span>
                    </div>
                    <button
                        onClick={() => navigateTo(item.toolName)}
                        className='bg-custom-effect hover:scale-105 transition-custom py-2 sm:py-3 px-4 sm:px-6 rounded-lg w-32 sm:w-44 z-50 text-white font-bold text-xs sm:text-sm lg:text-base'
                    >
                        Use Tool
                    </button>
                </div>
                <div className='w-36 h-36 p-2 flex justify-center items-center bg-white border-gradient !rounded-full absolute top-1 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                    <Image src={item.icon || "/default-icon.png"} alt='icon' width={88} height={88} />
                </div>
                <div>
                    <Image src={item.id % 2 === 0 ? BlueCircle : PinkCircle} alt='circle' className='absolute bottom-0 overflow-hidden rounded-[35px]' width={300} height={100} />
                </div>
            </div>
        </div>
    );

    return (
        <div className='flex flex-col justify-center gap-6   lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
                Calculate your EMI with
                <span className='text-gradient'> EpiCred Loan Calculator</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light '>Calculating your monthly EMI payments before applying for an education loan helps you stay prepared financially. You can now do it without even picking up a pen with EpiCred’s EMI Loan Calculator. This simple and easy-to-use tool gives you an estimated amount of your monthly EMI payments within a few seconds!</p>
            <p className='text-justify  md:text-sm text-xs  font-light '>All you need to do is enter the loan amount, expected rate of interest, and the number of months (Loan Tenure) and get a guesstimate today.</p>
            <p className='text-justify  md:text-sm text-xs  font-light '>You can also manually calculate the EMI payments by using the following formula: </p>
            <div className="flex flex-col gap-6  w-full ">
                <div className="grid grid-cols-1 gap-4 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4 font-semibold">
                            <p>EMI = [P * R * (1 + R)^n] / [(1 + R)^n - 1] </p>
                            <p>Where:</p>
                            <p>P = Principal loan amount. </p>
                            <p>R = Monthly interest rate (annual interest rate divided by 12). </p>
                            <p>n = Loan tenure in months.</p>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF] mt-0.5 w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='text-justify  md:text-sm text-xs  font-light'>Let’s say you took an education loan of ₹15,00,000 from IDFC FIRST Bank at an interest rate of 9.5% per annum. Your course duration is 1 year, and you choose a loan tenure of 10 years. If you start repayment immediately, you begin paying your EMIs from the very first month after disbursement, without a moratorium period. Based on this, your monthly EMI would be approximately ₹19,410.</p>

            {/* Desktop Layout */}
            <div className="hidden md:flex flex-wrap gap-20 xl:gap-12 justify-center mt-24 ">
                {cardData.map(desktopCard)}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden mt-16 w-full px-4">
                <AliceCarousel
                    mouseTracking
                    items={cardData.map(mobileCarouselCard)}
                    responsive={{ 0: { items: 1 } }}
                    disableDotsControls={false}
                    disableButtonsControls={true}
                    autoPlay
                    autoPlayInterval={4000}
                    infinite
                />
            </div>
        </div>
    );
};

export default CalculateEmi;
