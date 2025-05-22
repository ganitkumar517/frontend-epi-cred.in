import Image from 'next/image'
import React, { useState } from 'react'
import Loan from '../../../../public/services/loan.png'
import Globe from '../../../../public/services/globe.png'
import { useRouter } from 'next/navigation';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';

const TypeLoan = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedLoanType, setSelectedLoanType] = useState<'Domestic' | 'Abroad' | null>(null);

  const handleFormClose = () => {
    setIsDialogOpen(false);
    setSelectedLoanType(null);
  };

  const openDialog = (type: 'Domestic' | 'Abroad') => {
    setSelectedLoanType(type);
    setIsDialogOpen(true);
  };

  return (
    <div className='px-4'>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
        Type Of 
        <span className='text-gradient'>  Education Loan</span>
      </h2>
       <p className='md:text-sm text-xs py-8 px-4 md:px-12 lg:px-20  font-light'>Education loans are divided into two main categories: </p>
      <div className='flex flex-col lg:flex-row justify-center items-center xl:gap-28 gap-12 mt-6'>
        {/* Domestic Loan Card */}
        <div className='flex flex-col justify-center items-center gap-4  border p-6 border-[#969696] w-full md:w-[450px] rounded-2xl '>
          <Image src={Loan} alt='domestic-loan' width={50} height={50} />
          <h3 className='md:text-sm text-xs  text-[#3A3A3A] font-semibold text-center mt-2'>
          Unsecured Or  
            <span className='text-gradient'>  Collateral - Free Education Loan</span>
          </h3>
          <p className='text-[#8D8D8D] lg:text-sm text-xs'>Under this education loan, the student is able to avail of an education loan without providing any security or collateral.</p>
          <p className='text-[#8D8D8D] lg:text-sm text-xs font-semibold'>Here is what a Collateral free loan is in simple terms </p>
          <ul className='text-[#8D8D8D] lg:text-sm text-xs list-disc px-4'>
            <li>Students can get the loan without pledging any assets </li>
            <li>Sanction depends on academic record, course, and institute </li>
          </ul>
        </div>

        {/* Abroad Loan Card */}
        <div className='flex flex-col justify-center items-center gap-4  p-6 border border-[#969696] w-full md:w-[450px] rounded-2xl '>
          <Image src={Globe} alt='abroad-loan' width={50} height={50} />
          <h3 className='md:text-sm text-xs text-[#3A3A3A] font-semibold text-center mt-2'>
            Abroad
            <span className='text-gradient'>  Education Loans</span>
          </h3>
          <p className='text-[#8D8D8D] lg:text-sm text-xs'>Under this, collateral is demanded from the borrower, such as land or a house, in exchange for the loan amount</p>
          <p className='text-[#8D8D8D] lg:text-sm text-xs font-semibold'>Here are some basic examples of collateral</p>
          <ul className='text-[#8D8D8D] lg:text-sm text-xs list-disc px-4'>
            <li>Immovable property: House, flat, or non-agricultural land.</li>
            <li>Liquid security: Fixed deposits, Insurance policies (term insurance), or Government bonds</li>
          </ul>
        </div>
      </div>

      {/* ClaimFormDialog */}
      <ClaimFormDialog
        isShow={isDialogOpen}
        onClose={handleFormClose}
        prize="Education Loan"
        onClickName={selectedLoanType === 'Domestic' ? 'Domestic Education Loan' : 'Abroad Education Loan'}
        leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
      />
    </div>
  );
};

export default TypeLoan;
