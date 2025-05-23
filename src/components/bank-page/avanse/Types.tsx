import Image from 'next/image'
import React, { useState } from 'react'
import Loan from '../../../../public/services/loan.png'
import Globe from '../../../../public/services/globe.png'

const Types = () => {
  
  return (
    <div className='px-4'>
      <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center mt-16'>
      Explore Different Types of 
        <span className='text-gradient'>  Education Loans by Avanse Financial Services</span>
      </h2>
       <p className='md:text-sm text-xs py-8 px-4 md:px-10 lg:px-20 font-light'>With Avanse students can choose from different loan options after determining various factors. They are: </p>
      <div className='flex flex-col lg:flex-row justify-center items-stretch xl:gap-28 gap-12 mt-6'>
        {/* Domestic Loan Card */}
        <div className='flex flex-col justify-between items-center gap-4 p-6 border border-[#969696] w-full md:w-[450px] h-full rounded-2xl'>
          <div className='flex flex-col items-center gap-4'>
            <Image src={Loan} alt='domestic-loan' width={100} height={100} />
            <h3 className='text-xl text-[#3A3A3A] font-semibold text-center'>
              Unsecured    
              <span className='text-gradient'> Education Loan</span>
            </h3>
          </div>
          <p className='text-[#8D8D8D] text-justify h-[130px]'>For an unsecured loan students do not need to put up any collateral or security. The education loan is provided against the borrower's creditworthiness and their future employability.</p>
        </div>

        {/* Abroad Loan Card */}
        <div className='flex flex-col justify-between items-center gap-4 p-6 border border-[#969696] w-full md:w-[450px] h-full rounded-2xl'>
          <div className='flex flex-col items-center gap-4'>
            <Image src={Globe} alt='abroad-loan' width={100} height={100} />
            <h3 className='text-xl text-[#3A3A3A] font-semibold text-center'>
              Secured
              <span className='text-gradient'>  Education Loans</span>
            </h3>
          </div>
          <div className='flex flex-col gap-4 h-[130px] overflow-y-scroll px-1'>
            <p className='text-[#8D8D8D] text-justify'>For a secured loan students need to put up some collateral or security. As a collateral students can put up tangible/immovable property or liquid/intangible property</p>
            <p className='text-[#8D8D8D] font-semibold text-justify'>Following is the list of collateral accepted by Avanse: </p>
            <ul className='text-[#8D8D8D] md:text-base text-sm list-disc px-4'>
              <li>Residential property (apartment/house).</li>
              <li>Fixed deposit by any registered deposit-taking organisation, assigned in favour of Avanse</li>
              <li>Life insurance with a surrender value equal to the required security coverage </li>
              <li>Non-agricultural land </li>
            </ul>
          </div>
        </div>
      </div>
      <p className='md:text-sm text-xs py-8 px-4 md:px-10 lg:px-20 font-light'><strong>Note:-</strong> Depending on their financial needs and resources students can choose either a secured or an unsecured loan with Avanse. </p>

    </div>
  );
};

export default Types;
