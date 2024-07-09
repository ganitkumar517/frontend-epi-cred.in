import React from 'react'
import SessionForm from './SessionForm'
import FormBanner from '../../../public/image/session-form-banner.svg'
import Image from 'next/image'
export default function BookSession() {
  return (
    <div className="py-20 flex flex-col items-center" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex items-center gap-24  wow animate__animated animate__fadeInUp'>
        <Image src={FormBanner} alt='banner' className=' wow animate__animated animate__fadeInUp' />
        <SessionForm />
      </div>
    </div>
  );
}
