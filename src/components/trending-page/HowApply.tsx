import Image from 'next/image'
import React, { useState } from 'react'
const HowApplyImage = 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740218104/explore-more/rrk8ucqbhk9f7wdtjlhk.svg'
const HowApplyMobileImage = 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740218104/explore-more/mj2tbvrroxnaieonkj7m.svg'
import dynamic from 'next/dynamic';
const ClaimFormDialog = dynamic(() => import('./ClaimFormDialog'));

export default function HowApply() {

    const [isDialogOpen, setDialogOpen] = useState(false);

    const handleFormClose = () => {
        setDialogOpen(false);
    }
    return (
        <div style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} className='p-8 py-10  flex items-center gap-2 md:gap-16 flex-col'>
            <h3 className='text-xl md:text-[40px] font-bold leading-10 text-white text-center'>How to Apply ?</h3>
            <Image src={HowApplyImage} width={1212} height={196} alt='apply-processing' loading='lazy' className='hidden md:block w-full h-auto object-contain' />
            <Image src={HowApplyMobileImage} width={376} height={309} alt='apply-processing' loading='lazy' className='md:hidden w-full h-auto object-contain' />
            <button
          style={{ boxShadow: "0px 6px 32px 0px rgba(255, 255, 255, 0.40)" }}
          onClick={() => setDialogOpen(true)}
          className="relative   mt-6 bg-white  flex h-[50px] max-w-64 px-8 font-bold items-center justify-center rounded-full overflow-hidden text-black hover:text-white shadow-2xl transition-all 
               before:absolute before:h-0 before:w-0 before:rounded-full before:bg-transparent before:duration-500 before:ease-out 
               hover:shadow-purple-600 hover:before:h-56 hover:before:w-64 hover:before:bg-[linear-gradient(90deg,#da00ff,#4479ce)]"
        >
          <span className="relative z-10">Get Free Loan Advice</span>
        </button>
            {isDialogOpen && (
                <ClaimFormDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize={"Apply Now 1"}
                    leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                     onClickName="Education Loan Page-Apply-Now-1"
                />
            )}
        </div>
    )
}
