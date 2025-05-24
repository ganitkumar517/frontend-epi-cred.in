'use client';

import React from 'react';
import Ir from '../../../../public/services/ircalc.svg';
import emi from '../../../../public/services/emicalc.svg';
import loan from '../../../../public/services/loancalc.svg';
import Image from 'next/image';

import freeloan from '../../../../public/credila/freeloan.svg'
import doc from '../../../../public/credila/docs.svg'
import bag from '../../../../public/credila/bag.svg'
import papers from '../../../../public/credila/papers.svg'
import SendIcon from '@mui/icons-material/Send';
import ToolService from '../avanse/ToolService';



const Emi = () => {
    const defaultCards = [
        {
            id: 1,
            tool: 'Interest Calculator',
            imageSrc: Ir,
            description: 'Calculate your GPA with easy steps.',
        },
        {
            id: 2,
            tool: 'EMI Calculator',
            imageSrc: emi,
            description: 'Calculate your GPA with easy steps.',
        },
        {
            id: 3,
            tool: 'Loan Repayment Calculator',
            imageSrc: loan,
            description: 'Calculate your GPA with easy steps.',
        },
    ];

    const defaultCards2 = [
        {
            title: 'Free Loan Consultation',
            imageSrc: freeloan,
            description: 'Connect with our experienced loan advisors who will guide you in selecting the right type of education loan tailored to your needs.',
        },
        {
            title: 'Hassle-Free Documentation',
            imageSrc: doc,
            description: 'We will help sort out your documentation and make sure that you submit the right documents so that your application does not get rejected.',
        },
        {
            title: 'Best Loan Offer',
            imageSrc: bag,
            description: 'We have partenered with Credila and we help you access loans with lower interest rates and student-friendly repayment terms.',
        },
        {
            title: '100% Free Support ',
            imageSrc: papers,
            description: 'Our entire service, from consultation to loan approval, is absolutely free. You focus on your future, we’ll handle the rest. ',
        },
    ];

    return (
        // const navigateTo = (toolName: string) => {
        // console.log(`Navigating to ${toolName}`);
        // // Your navigation logic here (e.g., router.push or window.location)
        //  };
        <div className='flex flex-col gap-6 justify-center items-center lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 mt-16 font-light'>
            {/* section */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                How to Calculate EMI for Your <span className='text-gradient'> Credila Education Loan?</span>
            </h2>
            <div>
                <p className='text-[#3A3A3A] text-justify py-2 md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light'>
                    When you make arrangements for financing your studies, EpiCred's EMI Calculator is one tool you can't afford to miss. The easy-to-use calculator allows you to compute how much you pay monthly based on the amount borrowed, interest rate, and loan term. By changing these parameters, you can determine a repayment plan that suits you, giving you transparent information and peace of mind as you pursue your tertiary studies.</p>
                <p className='text-[#3A3A3A] text-justify py-2 md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light'>
                    By using the EpiCred EMI Calculator before taking an education loan, you can modify the loan amount or the tenure to suit your repayment ability.  </p>
            </div>
            <ToolService />


            {/* section */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-16'>
                Repayment Terms of
                <span className='text-gradient'> Credila Education Loans</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-5 w-full">
                {[
                    {
                        title: 'Moratorium Period', description:
                            ['The moratorium period typically covers the duration of the course. During this time, only interest payments are required',
                                'For some cases, the moratorium can extend beyond the course duration, but this is generally not standard practice ',]
                    },
                    {
                        title: 'Repayment Tenure', description:
                            ['Credila offers a repayment tenure ranging from 12 to 15 years, including the moratorium period',
                                'The exact tenure is determined based on factors like the borrowers repayment capacity, course prospects, and co - applicants age',]
                    },
                    {
                        title: 'Prepayment Terms', description:
                            ['Credila allows part or full prepayment of the loan without any prepayment charges',
                                'Borrowers can choose to prepay the loan as per their financial convenience, which can help reduce the total interest paid over time.',]
                    },
                ].map((course, index) => (
                    <div key={index} className="flex flex-col gap-2 p-4 rounded-md w-full" style={{ backgroundColor: '#EDF4FF', borderLeft: '3px solid blue' }}>
                        <p className='text-xl font-normal'>{course.title}</p>
                        {course.description.map((desc, index) => (
                            <div className="flex items-start gap-4 w-full">
                                <SendIcon className="text-[#1F3F77] w-5 h-5" />
                                <p className="md:text-sm text-xs">{desc}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* section */}
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                How to Apply for an
                <span className='text-gradient'> Credila Education Loan Via EpiCred?</span>
            </h2>
            <div>
                <p className='text-[#3A3A3A] text-justify py-2 md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light'>
                    Now we know that it is a quite complicated process to obtain an education loan. In order to make it smooth and hassle-free, you can contact EpiCred. Our education loan experts will assist you in this regard and will deal with everything right from documentation to disbursal of the loan.  </p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-10 md:gap-20 py-8 md:py-10'>
                {defaultCards2.map((card, index) => (
                    <div
                        key={index}
                        className='cursor-pointer flex flex-col justify-center w-full sm:w-[260px] md:w-[300px] h-auto border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out shadow-[0_4px_32px_0px_#D5E3FA] hover:shadow-lg'
                    >
                        <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
                        <p className='sm:text-sm text-[#000] text-center py-3 font-semibold'>
                            {card.title}
                        </p>
                        <p className='text-xs text-justify text-gray-600 py-2'>
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
            <p className='text-[#3A3A3A] text-justify py-2 md:text-sm text-xs font-light'>Looking for the best education loan options? Let us help you secure the right loan tailored to your study plans</p>
            <button
                className=" md:text-base my-4 text-xs shin bg-custom-effect p-2 w-[160px] sm:w-[200px] rounded-lg text-white font-bold hover:scale-105 transition-custom mx-auto"
            >
                Talk To our Expert
            </button>
        </div>
    );
};

export default Emi;