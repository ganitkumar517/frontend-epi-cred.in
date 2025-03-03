import React from 'react'
import { Dispatch, SetStateAction } from 'react'

interface SpinContentProps {
    setShowConfetti: Dispatch<SetStateAction<boolean>>;
}

const Step1 = 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1737265188/HomePage/cta-steps/jdxiul8cztsq8km06isv.svg'
const Step2 = 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1737265188/HomePage/cta-steps/rfrsiaceioqdztujz6dd.svg'
const Step3 = 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1737265188/HomePage/cta-steps/hyx2lz8vrtgb0vptbqms.svg'
const Step4 = 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1737265188/HomePage/cta-steps/jdaarka2wbmmsbntg8j5.svg'
const Step5 = 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1737265188/HomePage/cta-steps/rhqun9pf724yxyl5utze.svg'
import Image from 'next/image'
import Spinner from './price-spinner/Spinner'

const SpinContent: React.FC<SpinContentProps> = ({ setShowConfetti }) => {
    const rewardData = [
        {
            heading: "Reward Claim After Loan Disbursement:",
            description: "Users will only receive their reward after the successful disbursement of their education loan. This ensures users complete the loan process to be eligible for the rewards.",
            stepIcon: Step1
        },
        {
            heading: "Single Reward Per Loan Disbursement:",
            description: "Users can only claim one reward per loan disbursement. Even if they spin the wheel multiple times, only the first reward after each disbursement is valid.",
            stepIcon: Step2
        },
        {
            heading: "Spin Cooldown Period:",
            description: "After each spin, users must wait 2 days before they can spin the wheel again.",
            stepIcon: Step3
        },
        {
            heading: "Unique Reward System:",
            description: "Users cannot receive the same reward twice. If a user lands on a reward they have already received, they will automatically be re-spun to ensure a different reward.",
            stepIcon: Step4
        },
        {
            heading: "Referral Bonus:",
            description: "Users who refer a friend to apply for a loan and get their loan successfully disbursed will earn an additional spin. This additional spin can only be used after the friend's loan.",
            stepIcon: Step5
        }
    ];

    return (
        <div className='sm:py-16 py-5'>
            <div className=''>
                <h1 className='sm:text-4xl md:text-5xl text-4xl font-bold text-gradient text-center sm:mb-16 mb-3 mt-8 md:mt-2 pb-3 ' style={{
                    lineHeight: '1.2',
                    fontSize: 'clamp(36px, 10vw, 66px)', // Adjust the size smoothly for mobile devices
                }}> Spin the Wheel,<br className='md:hidden' /> Get the Reward </h1>
            </div>
            <div className='flex flex-col lg:flex-row items-center justify-between lg:px-32 gap-4 px-4'>
                <div className='sm:scale-90 scale-[.4] -my-16'>
                    <Spinner setShowConfetti={setShowConfetti} />
                </div>
                <div className='sm:max-w-[600px] w-auto px-5 sm:px-0'>
                    <p className='sm:text-3xl text-2xl text-[#02347D] font-bold text-center mb-11'>Terms and conditions:-</p>
                    <div>
                        {rewardData.map((item, index) => (
                            <div key={index} className='flex items-start gap-6'>
                                <Image src={item.stepIcon} alt='stepIcon' width={100} height={60} className='pb-7 ' priority />
                                <div className='mb-6 flex flex-col gap-4 max-w-[400px]'>
                                    <h2 className=' text-[#3A3A3A] font-bold'>{item.heading}</h2>
                                    <p className='text-sm'>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SpinContent
