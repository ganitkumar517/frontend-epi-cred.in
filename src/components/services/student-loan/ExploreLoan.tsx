import Image from 'next/image'
import React, { useState } from 'react'
import Loan from '../../../../public/services/loan.png'
import Globe from '../../../../public/services/globe.png'
import { useRouter } from 'next/navigation';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';

const ExploreLoan = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedLoanType, setSelectedLoanType] = useState<'Domestic' | 'Abroad' | null>(null);

  const handleFormClose = () => {
    setIsDialogOpen(false);
    // setSelectedLoanType(null);
  };

  const openDialog = (type: 'Domestic' | 'Abroad') => {
    setSelectedLoanType(type);
    window.location.href = "#form"
    // setIsDialogOpen(true);
  };

  return (
    <div className='px-4'>
      <p></p>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center mt-16'>
        Explore Our
        <span className='text-gradient'>  Education Loans</span>
      </h2>

      <div className='flex flex-col lg:flex-row justify-center items-center xl:gap-28 gap-12 mt-16'>
        {/* Domestic Loan Card */}
        <div className='flex flex-col justify-center items-center gap-4 md:p-3 border p-4 border-[#969696] w-full md:w-[450px] rounded-2xl '>
          <Image src={Loan} alt='domestic-loan' width={100} height={100} />
          <a href="/domestic-education-loan">
            <h3 className='text-xl text-[#3A3A3A] font-semibold text-center mt-2 cursor-pointer hover:underline'>
              Domestic
              <span className='text-gradient'> Education Loans</span>
            </h3>
          </a>

          <ul className='text-[#8D8D8D] md:text-base text-sm list-disc px-4'>
            <li>For UG and PG programs across India</li>
            <li>Covers tuition, hostel, books, and more</li>
            <li>Quick disbursal with minimal documentation</li>
          </ul>
          <button
            className="shin bg-custom-effect p-2 sm:w-[180px] my-5 rounded-lg text-white font-bold hover:scale-105 transition-custom"
            onClick={() => openDialog('Domestic')}
          >
            Speak to an Advisor
          </button>
        </div>

        {/* Abroad Loan Card */}
        <div className='flex flex-col justify-center items-center gap-4 md:p-3 p-4 border border-[#969696] w-full md:w-[450px] rounded-2xl '>
          <Image src={Globe} alt='abroad-loan' width={100} height={100} />
          <a href="/abroad-education-loan">
            <h3 className='text-xl text-[#3A3A3A] font-semibold text-center mt-2 hover:underline cursor-pointer'>
              Abroad
              <span className='text-gradient'>  Education Loans</span>
            </h3>
          </a>

          <ul className='text-[#8D8D8D] md:text-base text-sm list-disc px-4'>
            <li>Covers top countries: US, UK, Canada, Europe & more</li>
            <li>Pre-admission loan availability</li>
            <li>Collateral and Non-Collateral options available</li>
          </ul>
          <button
            className="shin bg-custom-effect p-2 sm:w-[180px] my-5 rounded-lg text-white font-bold hover:scale-105 transition-custom"
            onClick={() => openDialog('Abroad')}
          >
            Speak to an Advisor
          </button>
        </div>
      </div>

      {/* ClaimFormDialog */}
      <ClaimFormDialog
        isShow={isDialogOpen}
        onClose={handleFormClose}
        prize={selectedLoanType === 'Domestic' ? 'Domestic Education Loan' : 'Abroad Education Loan'}
        onClickName={selectedLoanType === 'Domestic' ? 'Domestic Education Loan' : 'Abroad Education Loan'}
        leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
      />
    </div>
  );
};

export default ExploreLoan;
