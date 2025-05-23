'use client'
import React from 'react';
import StepGuide from '@/components/services/common/StepGuide';
import Step1 from '../../../../public/services/step-1.svg'
import Step2 from '../../../../public/services/step-2.svg'
import Step3 from '../../../../public/services/step-3.svg'
import Step4 from '../../../../public/services/step-4.svg'
import Step5 from '../../../../public/services/step-5.svg' 


const BenefitsCredila = () => {
    const majorBenefitsData = [
        {
            title: 'Broad Coverage',
            description: 'Credila covers up to 100% of educational expenses. This will help you cover all expenses, even travel expenses. So if you want to study abroad, then getting a loan from Credila would be a good option.',
            imageSrc: Step1,
            backgroundColor: '#FFF0F6',
        },
        {
            title: 'Pre-Admission Loan Approval',
            description: 'With Credila, while still in India, you can get your loan approval even before getting admission confirmation letter from university. You can also get it done while you are in India or abroad.',
            imageSrc: Step2,
            backgroundColor: '#FFF0E0'
        },
        {
            title: 'Easy Going Repayment Tenure',
            description: 'Education loan can be repaid over a period of up to 15 years including a moratorium period during the course duration plus one year after completion.',
            imageSrc: Step3,
            backgroundColor: '#F3E5FF',
        },
        {
            title: 'No Upper Limit on Loan Amount',
            description: 'There is no cap on the maximum loan amount for secured loans, and unsecured loans can go up to 75 lakhs. This would be feasible if you are going for high-cost programs abroad.',
            imageSrc: Step4,
            backgroundColor: '#E8F5E9'
        },
        {
            title: 'Customized Loan Solutions',
            description: 'Credila also offers tailored loan options based on an applicant\'s financial history, country of study, course and the university.',
            imageSrc: Step5,
            backgroundColor: '#E1F5FE'
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 mt-16 font-light'>
            <StepGuide
                heading="Major Benefits of Taking and"
                highlight="Education Loan from Credila"
                description1="Credila offers several benefits to students seeking education loans for higher studies in India or abroad. Below are the major advantages of taking an education loan from Credila:"
                cardData={majorBenefitsData}
            />
        </div>
    );
};

export default BenefitsCredila;