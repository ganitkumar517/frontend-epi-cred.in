import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/step-1.svg'
import Step2 from '../../../../public/services/step-2.svg'
import Step3 from '../../../../public/services/step-3.svg'
import Step4 from '../../../../public/services/step-4.svg'
import Step5 from '../../../../public/services/step-5.svg'
import Step6 from '../../../../public/services/step-6.svg'

const GetStarted = () => {

    const cardData = [
        {
            title: 'Sign Up Online',
            imageSrc: Step1, 
            description: 'Visit the EpiCred website and fill out the simple online form. It only takes about 5 minutes to complete.',
            backgroundColor: '#E2E2FF',
        },
        {
            title: 'Submit Your Details',
            imageSrc: Step2, 
            description: 'Provide your basic information like your visa, passport, and Indian credit score—no need for a U.S. credit history or SSN.',
            backgroundColor: '#FFD6CE',
        },
        {
            title: 'Get Personalized Card Options',
            imageSrc: Step3, 
            description: 'Zolve will show you the best personalised credit card options based on your Indian credit history.',
            backgroundColor: '#EBFDFF',
        },
        {
            title: 'Choose Your Card',
            imageSrc: Step4, 
            description: 'Pick the card that suits your needs, with benefits like high credit limits and cashback rewards.',
            backgroundColor: '#FFFBD8',
        },
        {
            title: 'Get Approved',
            imageSrc: Step5, 
            description: 'Once approved, you’ll receive your card and can start using it right away, even before you leave for the U.S.',
            backgroundColor: '#FFE7F0',
        },
        {
            title: 'Start Earning Rewards',
            imageSrc: Step6, 
            description: 'Use your Zolve card for purchases and start earning cashback and other rewards from Day 1.',
            backgroundColor: '#F8FFE6',
        }]
  return (
    <div className='flex flex-col justify-center items-center pt-8'>
          <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>How to<span className='text-gradient'> Get Started</span> </h1>
          <div className='grid grid-cols-3 gap-12 py-10'>
            {cardData.map((card, index) => (
                <div key={index} style={{ backgroundColor: card.backgroundColor }} className='flex flex-col justify-center w-[270px] h-[390px] border border-[#E6E6E6] p-1 items-center rounded-xl  '>
                    <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
                    <p className='text-xl text-[#3A3A3A] text-center py-2  font-semibold'>{card.title}</p>
                    <p className='text-base text-[#3A3A3A] pt-3 pl-4'>{card.description}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default GetStarted
