import React from 'react'
import SessionForm from './SessionForm'
import FormBanner from '../../../public/image/session-form-banner.svg'
import Image from 'next/image'

export default function BookSession() {
  return (
    <div className="py-0 lg:py-20 xl:py-20 xl:px-10 lg:px-10 flex flex-col items-center bg-none lg:bg-[url('/image/HowItWorkBackground.svg')] xl:bg-[url('/image/HowItWorkBackground.svg')] bg-cover bg-no-repeat">
      <div className='flex flex-col lg:flex-row items-center gap-24 wow animate__animated animate__fadeInUp'>
        <div className='hidden lg:block wow animate__animated animate__fadeInUp'>
          <Image src={FormBanner} alt='banner' />
        </div>
        <div className='w-full lg:w-auto'>
          <SessionForm />
        </div>
      </div>
    </div>
  );
}
