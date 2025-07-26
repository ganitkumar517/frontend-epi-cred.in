'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Grid from '@/components/common/Grid';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

const BankBanner = ({
  bgColor = '#F37A1D',
  textColor = '#F37A1D',
  title = 'InCred Education Loan',
  descriptionColor = '#000',
  logoSrc = '/banks-logo/incred.webp',
  logoAlt = 'incred-bank',
  interestRate = 'Starting from 9.05%',
  serviceCharge = 'Free of Cost',
  marginMoney = 'Nill',
}) => {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCheckEligibility = () => {
    router.push('/education-loan-eligibility-checker');
  };

  const handleApplyNow = () => {
    setIsDialogOpen(true);
  };

  const handleFormClose = () => {
    setIsDialogOpen(false);
  };

  const getPrizeFromUrl = () => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname; // e.g., "/forex-card"
      const segments = path.split('/').filter(segment => segment); // Split and remove empty segments
      return segments[segments.length - 1] || 'fallback-prize'; // Return last segment or fallback
    }
    return 'fallback-prize'; // Fallback for server-side rendering
  };


  return (
    <div className="xl:h-[430px] md:h-[300px] relative">
      <div className='flex items-center gap-1.5 md:hidden py-3 px-2 ' >
        <HomeOutlinedIcon className="text-[#DA00FF] cursor-pointer" onClick={() => router.push('/')} />
        <span className="text-[#02347D]">{'>'}</span>
        <span className="text-[#02347D] lg:text-base md:text-sm text-xs cursor-pointer" onClick={() => router.push('/education-loan')}>Student Loan</span>

        <span className="text-[#02347D]">{'>'}</span>
        <span className="text-[#02347D] lg:text-base md:text-sm text-xs ">{title}</span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-3 md:gap-0">
        <div
          className="md:w-2/5 w-full flex justify-center items-center md:p-8 lg:p-14 p-4 md:h-[280px] xl:h-[400px]"
          style={{ backgroundColor: bgColor }}
        >
          <div className="bg-white rounded-2xl">
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={320}
              height={160}
              className="md:w-[320px] md:h-[160px] w-[200px] p-3 "
            />
          </div>
        </div>
        <div className="flex flex-col md:w-3/5 w-full items-start justify-center gap-2 xl:h-[400px] md:h-[280px] relative lg:pl-16 md:pl-8 pl-4 xl:pt-14 lg:pt-7">
          <div className="w-full h-full absolute left-0 right-0 top-0 z-10">
            <Grid />
          </div>
          <div className='md:flex items-center gap-1.5 hidden py-2 z-20' >
            <HomeOutlinedIcon className="text-[#DA00FF] cursor-pointer" onClick={() => router.push('/')} />
            <span className="text-[#02347D]">{'>'}</span>
            <span className="text-[#02347D] lg:text-base md:text-sm text-xs cursor-pointer hover:underline " onClick={() => router.push('/education-loan')}>Student Loan</span>
            <span className="text-[#02347D]">{'>'}</span>
            <span className="text-[#02347D]">{title}</span>
          </div>

          <h1
            className="xl:text-4xl lg:text-3xl md:text-2xl text-xl font-bold text-nowrap z-20  "
            style={{ color: textColor }}
          >
            {title}
          </h1>
          <p
            className="xl:text-xl  md:text-base  text-xs  mxs:text-sm z-20"
            style={{ color: descriptionColor }}
          >
            Unlock hassle-free education loan assistance with EpiCred!
          </p>
          <div className="flex md:flex-nowrap flex-wrap gap-4 lg:gap-6 xl:gap-20 xl:pt-8 pt-4 z-20 ">
            <div className="flex gap-2 items-center text-nowrap">
              <Image src="/banks-logo/percent.svg" alt="" width={36} height={36} />
              <div>
                <p className="font-bold xl:text-base lg:text-sm text-xs">Interest Rates</p>
                <p className="lg:text-xs text-[10px]">{interestRate}</p>
              </div>
            </div>
            <div className="flex gap-2 items-center text-nowrap">
              <Image src="/banks-logo/ruppee.svg" alt="" width={36} height={36} />
              <div>
                <p className="font-bold xl:text-base lg:text-sm text-xs">Service Charge</p>
                <p className="lg:text-xs text-[10px]">{serviceCharge}</p>
              </div>
            </div>
            <div className="flex gap-2 items-center text-nowrap">
              <Image src="/banks-logo/margin.svg" alt="" width={36} height={36} />
              <div>
                <p className="font-bold xl:text-base lg:text-sm text-xs">Margin Money</p>
                <p className="lg:text-xs text-[10px]">{marginMoney}</p>
              </div>
            </div>
          </div>
          <div className="flex lg:gap-10 xl:mt-12 lg:mt-8 mt-6 gap-5 z-20">
            <button
              className="shin bg-white border-gradient xs:text-base text-sm p-2 w-[140px] xs:w-[160px] lg:w-[180px] rounded-lg font-bold hover:scale-105 transition-custom"
              onClick={handleCheckEligibility}
            >
              <div className="text-gradient">Check Eligibility</div>
            </button>
            <a href='#form'>
              <button
                className="shin bg-custom-effect p-2 xs:text-base text-sm xs:w-[160px] w-[140px] lg:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
              // onClick={handleApplyNow}
              >
                Apply Now
              </button>
            </a>
          </div>
        </div>
      </div>
      <ClaimFormDialog
        isShow={isDialogOpen}
        onClose={handleFormClose}
        prize={getPrizeFromUrl()}
        onClickName="lenders Education Loan"
        leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
      />
    </div>
  );
};

export default BankBanner;