import React from 'react'
import Heading from './Heading'
import Image from 'next/image'

const steps = [
    {
        title: ['Easy Selection &', 'Enrollment'],
        number: 1,
        image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1758020007/enrollment_upvo1c.webp",
        alt: 'enrollment-image',
        description: 'Students choose the EMI option during enrollment, gaining flexibility in fee payments while making education more accessible and affordable.',
    },
    {
        title: ['Instant Fee', 'Disbursement'],
        number: 2,
        image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1758020535/disbursement_fr1ite.webp",
        alt: 'Disbursement-image',
        description: 'Epicred instantly pays the institute upfront, ensuring smooth operations without financial delays or disruptions.',
    },
    {
        title: ['Convenient', 'Repayment & Growth'],
        number: 3,
        image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1758020555/growth_uk4dlc.webp",
        alt: 'Repayment-image',
        description: 'Students repay the loan through manageable EMIs, while institutes enjoy timely fee payments, stable cash flow, and sustained revenue growth.',
    }
];

export default function PartnerWorks() {
    return (
        <div className='flex flex-col lg:gap-16 gap-6 py-6 lg:py-12 md:gap-12 md:py-12'>
            <Heading startText='How the Partnership ' endText=' Works?' />
            <div className='flex justify-center gap-6 flex-wrap px-4 md:px-12 '>
                {steps.map((step, idx) => (
                    <div
                        key={idx}
                        className={`
                            p-6 border border-[#4479CE] rounded-3xl flex flex-col justify-between h-[400px] lg:max-w-[400px] w-full md:max-w-full
                            transition-all duration-500 delay-100 group
                            hover:border-[#5D38DE]
                            bg-white
                            shadow-md
                        `}
                        style={{ boxSizing: 'border-box' }}
                    >
                        <div className='flex items-center justify-between'>
                            <div className='flex flex-col gap-3'>
                                <p className='transition-all duration-500 delay-100'>{step.title[0]}</p>
                                <p
                                    className={`
                                        md:text-2xl text-base font-bold transition-all duration-500 delay-150
                                        group-hover:underline
                                        underline-offset-4
                                        
                                    `}
                                >
                                    {step.title[1]}
                                </p>
                            </div>
                            <div
                                className={`
                                    rounded-full w-[70px] h-[70px] flex justify-center items-center text-2xl font-bold
                                    transition-all duration-500 delay-200
                                    bg-[#5D38DE] text-white border-2 border-transparent
                                    group-hover:bg-white group-hover:text-[#5D38DE] group-hover:border-[#5D38DE]
                                `}
                            >
                                {step.number}
                            </div>
                        </div>
                        <p
                            className={`
                                mt-6 text-xs  md:text-base transition-all duration-500 delay-300
                               opacity-100 max-h-40 lg:opacity-0 lg:max-h-0 overflow-hidden
                                group-hover:opacity-100 group-hover:max-h-40
                            `}
                            style={{
                                transitionProperty: 'opacity, max-height',
                            }}
                        >
                            {step.description}
                        </p>
                        <div className='flex justify-end mt-auto'>
                            <div
                                className={`
                                    transition-all duration-500 delay-200
                                    w-[240px] h-[150px] group-hover:w-[120px]
                                    flex items-end
                                `}
                                style={{
                                    overflow: 'hidden',
                                }}
                            >
                                <Image
                                    src={step.image}
                                    alt={step.alt}
                                    width={240}
                                    height={150}
                                    className='w-full h-full object-contain transition-all duration-500 delay-200 group-hover:scale-90'
                                    style={{
                                        transitionProperty: 'width, transform',
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
