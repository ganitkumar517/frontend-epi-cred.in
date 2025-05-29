'use client'
import React from 'react'
import Step1 from '../../../public/services/us-bank-account/Group 2.svg'
import Step2 from '../../../public/services/us-bank-account/Group 3.svg'
import Step3 from '../../../public/services/us-bank-account/Group 4.svg'
import Step4 from '../../../public/services/us-bank-account/Group 5.svg'
import Step5 from '../../../public/services/us-bank-account/Group 6.svg'

import StepGuide from '../services/common/StepGuide'
export default function StepsOpen() {

    const cardData = [
        {
            title: 'Connect with Our Team',
            imageSrc: Step1,
            description: 'You can reach out to us, and we will walk you through the process.',
            backgroundColor: '#FBE9F6',
        },
        {
            title: 'Share Your Documents Digitally',
            imageSrc: Step2,
            description: 'And yes, no branch visits. Just upload your passport, university offer letter, and a few basic documents, all from the comfort of your home in India.',
            backgroundColor: '#FFE9E9',
        },
        {
            title: 'Application with ICICI Bank UK',
            imageSrc: Step3,
            description: 'Our team will handle the backend process directly with the bank. You won’t have to worry about back and forth communication or compliance issues.',
            backgroundColor: '#E5E5FF',
        },
        {
            title: 'Ready-to-Use UK Bank Account',
            imageSrc: Step4,
            description: 'Upon approval, you will be issued with your UK sort code and account number.',
            backgroundColor: '#E7FFE7',
        },
        {
            title: 'Receive Your Debit Card',
            imageSrc: Step5,
            description: 'Your ICICI UK debit card will be delivered to your UK or Indian address, which will be ready for use from day one.',
            backgroundColor: '#E9F9FF',
        },
    ]

    return (
        // <div className='flex flex-col justify-center items-center mt-16'>
        <div className="mt-8">
            <div className="px-4  py-5 md:px-10 lg:px-20 text-justify">

                <StepGuide
                    heading="Steps To Open A"
                    highlight="UK Bank Account"
                    description1="Opening a personal bank account in the UK is complex. You will have to take care of everything from documentation to verification and post-arrival formalities. That is why we have joined hands with ICICI UK to make the entire process easy. The bank provides HomeVantage Current Account that is specially made for Indian students who are going to study abroad."
                    description2="This is how to open your UK student bank account with us:"
                    cardData={cardData} />
            </div>
        </div>
    )
}
