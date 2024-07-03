import React from 'react'
import Heading from './Heading'
import SessionForm from './SessionForm'
import FormBanner from '../../../public/image/session-form-banner.svg'
import Image from 'next/image'
export default function BookSession() {
  return (
    <div className="py-20 flex flex-col items-center" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <div className='flex items-center gap-6'>
        <Image src={FormBanner} alt='banner' />
        <SessionForm />
      </div>
    </div>
  );
}
