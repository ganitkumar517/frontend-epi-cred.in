import Image from 'next/image'
import React from 'react'
import Team from'../../../public/career-page/team.svg'
import Learning from'../../../public/career-page/learning.svg'
import Secured from'../../../public/career-page/secured.svg'
import Upgrade from'../../../public/career-page/upgrade.svg'



const Benefits = () => {
  return (
    <div className='flex flex-col lg:flex-row  items-start sm:py-36 py-12'>
      <div className='sm:px-20 px-10 flex flex-col gap-5'>
        <p className='text-xl text-[#DA00FF] font-bold '>BENEFITS</p>
         <h1 className='sm:text-4xl text-2xl text-[#02347D] font-bold'>Why you Should Join Our Awesome Team</h1>
         <p className='text-sm text-[#3A3A3A] '>We want to feel like home when you are working at <span className='font-bold text-gradient'>EpiCred</span> & for that we have curated a great set of benefits for you.It all starts with the free lunch!</p>
      </div>
      <div className='flex flex-col sm:flex-row gap-7 sm:px-20 px-10 lg:px-0 pt-10 lg:pt-0'>
        <div className='flex flex-col gap-8'>
        <div className='space-y-4'>
       <Image width={74} src={Team} height={74} alt='team' className=''/>
       <h1 className='text-[#001833] text-xl font-bold'>Team Work</h1>
       <p className='text-sm text-[#3A3A3A] '>Collaboration is the key to success. Our focus on teamwork helps foster a supportive environment where everyone contributes, learns, and grows together. Together, we achieve more.</p>
      </div>
        <div className='space-y-4'>
       <Image width={74} src={Learning} height={74} alt='Future' className=''/>
       <h1 className='text-[#001833] text-xl font-bold'>Secured Future</h1>
       <p className='text-sm text-[#3A3A3A] '>Building a stable tomorrow begins today. With our innovative solutions and forward-thinking approach</p>
      </div>
        </div>
        <div className='flex flex-col gap-8'>
        <div className='space-y-4'>
       <Image width={74} src={Secured} height={74} alt='Learning' className=''/>
       <h1 className='text-[#001833] text-xl font-bold'>Learning Opportunity</h1>
       <p className='text-sm text-[#3A3A3A] '>Every day brings new chances to grow. Embrace a culture of continuous learning that empowers you to acquire new knowledge, refine your skills</p>
      </div>
        <div className='space-y-4'>
       <Image width={74} src={Upgrade} height={74} alt='Upgrade' className=''/>
       <h1 className='text-[#001833] text-xl font-bold'>Upgrade Skill</h1>
       <p className='text-sm text-[#3A3A3A] '>Adaptation is the cornerstone of progress. Sharpen your abilities and upgrade your skillset with cutting-edge resources and guidance</p>
      </div>
        </div>
      </div>
     
    </div>
  )
}

export default Benefits
