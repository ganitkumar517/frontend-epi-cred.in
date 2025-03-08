import Link from 'next/link'
import React, {useState} from 'react'
import ClaimFormDialog from "./ClaimFormDialog";

export default function WhyChoose() {
     const [isDialogOpenAdvice, setDialogOpenAdvice] = useState(false);
    
      const handleFormCloseAdvice = () => {
        setDialogOpenAdvice(false);
      };
    return (
        <div style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} className='pb-16 pt-[50px] px-4 md:px-20 flex gap-10 md:gap-16 flex-col'>
            <h3 className='text-2xl md:text-[40px] font-bold leading-10 text-white text-center'>Why Choose Epicred?</h3>
            <div className='flex justify-between flex-col gap-16 xl:gap-9 lg:flex-row items-center'>
                <div className='grid grid-cols-2 gap-4'>
                    <div className='h-20 w-auto text-xs md:text-base md:w-60 rounded-lg bg-warning-50 flex justify-center items-center px-3'>Compare 15+ lenders, save big</div>
                    <div className='h-20 w-auto text-xs md:text-base md:w-60 rounded-lg bg-warning-50 flex justify-center items-center px-3'>No hidden charges, 100% transparency</div>
                    <div className='h-20 w-auto text-xs md:text-base md:w-60 rounded-lg bg-warning-50 flex justify-center items-center px-3'>Fast approvals, hassle-free process</div>
                    <div className='h-20 w-auto text-xs md:text-base md:w-60 rounded-lg bg-warning-50 flex justify-center items-center px-3'>Loans with flexible repayment</div>
                </div>
                <div className='flex flex-col justify-center items-center gap-12'>
                    <p className='text-sm text-center md:text-start md:text-xl text-white'>Non collateral loans upto INR 1.5 crore starting at 9.25%</p>
                   
                        <button  onClick={() => setDialogOpenAdvice(true)} className='rounded-full max-w-[250px] bg-white py-3 px-6 font-bold relative   flex h-[50px]  items-center justify-center  overflow-hidden text-black hover:text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-[250px] hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]' style={{ boxShadow: '0px 6px 32px 0px rgba(255, 255, 255, 0.40)', background: 'linear-gradient(90deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)' }} > <span className="relative z-10">Get Free Loan Advice</span></button>
                   <ClaimFormDialog
                             isShow={isDialogOpenAdvice}
                             onClose={handleFormCloseAdvice}
                             prize={"Free Loan Advice"}
                             leadBySource="new-cta-page"
                             onClickName="Education loan Page free-loan-advice"
                           />
                </div>
            </div>
        </div>
    )
}
