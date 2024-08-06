'use client';

import React from 'react';
import Coming from '../../../public/image/coming-soon.svg';
import Image from 'next/image';
import Nav from './Nav';
import { useRouter } from 'next/navigation';

const ComingSoon = () => {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };


  return (
    <Nav>
      <div
        className="flex flex-col gap-20 fixed top-10 left-0 right-0 bottom-0"
        style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}
      >
        <div className='flex flex-col justify-center items-center h-full'>
          <Image src={Coming} alt='banner' height={360} width={500} className='scale-90 flex justify-center place-items-center ' />
          <button
            className="shin bg-custom-effect p-2 w-[180px] rounded-10 mt-16 mr-8 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
            onClick={handleGoBack}
          >
            Go Back
          </button>
        </div>
        <p className='flex justify-end px-2 py-2 text-gray-400'>
          Powered by
          <span className='text-blue-400 px-2 font-sarabun'> EpiScholar Edtech</span>
        </p>
      </div>
    </Nav>
  );
};

export default ComingSoon;
