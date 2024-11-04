import React from 'react'
import Image from 'next/image'


// Import SVG images from different folders
import SignUp from '../../../public/refer-earn/Sign-up.svg'
import ReferFriends from '../../../public/refer-earn/Refer-friends.svg'
import EarnRewards from '../../../public/refer-earn/Earn-rewards.svg'
import TrackProgress from '../../../public/refer-earn/Track-progress.svg'
import ShareLink from '../../../public/refer-earn/ShareLink.svg'

// Array of steps with imported images
const steps = [
  {
    id: 1,
    step: 'Step 1',
    title: 'Sign Up',
    description: 'To get started, sign up for our referral program.',
    image: SignUp,
  },
  {
    id: 2,
    step: 'Step 2',
    title: 'Share your Link',
    description: 'Share your referral link with friends through social media.',
    image: ShareLink,
  },
  {
    id: 3,
    step: 'Step 3',
    title: 'Your friends sign up',
    description: 'Friends using your link get bonus.',
    image: ReferFriends,
  },
  {
    id: 4,
    step: 'Step 4',
    title: 'Earn Rewards',
    description: 'Each referral earns 2500 rupees. Every 5th referral gets 5000 bonus.',
    image: EarnRewards
    ,
  },
  {
    id: 5,
    step: 'Step 5',
    title: 'Track referrals',
    description: 'Track referrals and rewards on your dashboard.',
    image: TrackProgress,
  },
];

const HowItWork = () => {
  return (
    <div className='flex flex-col justify-center items-center mt-20 px-4'>
      <h1 className='text-4xl font-bold text-[#3A3A3A]'>How It Works</h1>
      <p className='text-[#02347D] md:text-2xl text-xl py-4 text-justify'>See how the referral journey works, including how to refer others and earn rewards.</p>
      <div className='mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 py-6'>
        {steps.map((step) => (
          <div key={step.id} className="relative flex flex-col bg-white border shadow-lg rounded-xl p-5 w-[310px] h-[380px] card">

            <h3 className="text-xl text-gray-400">
              {step.step}
            </h3>
            <div className='flex flex-col justify-center items-center mt-10 text-center'>
              <Image src={step.image} alt={step.title} height={140} width={140} />
              <p className="mt-8 text-3xl font-bold">
                {step.title}
              </p>
              <p className="mt-2 text-lg text-[#02347D]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HowItWork
