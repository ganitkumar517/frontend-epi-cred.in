import Image from 'next/image'
import React, { useState } from 'react'
import HowApplyImage from '../../../public/explore-more/how-apply.svg'
import HowApplyMobileImage from '../../../public/explore-more/how-apply-mobile.svg'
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
            <Image src={HowApplyImage} alt='apply-processing' loading='lazy' className='hidden md:block w-full h-auto object-contain' />
            <Image src={HowApplyMobileImage} alt='apply-processing' loading='lazy' className='md:hidden w-full h-auto object-contain' />
            <button className='rounded-full bg-white py-3 px-8 mt-6 font-bold' style={{ boxShadow: '0px 6px 32px 0px rgba(255, 255, 255, 0.40)' }} onClick={() => setDialogOpen(true)}>Apply Now</button>
            {isDialogOpen && (
                <ClaimFormDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize={"Free Loan Advice"}
                    leadBySource="new-cta-page"
                />
            )}
        </div>
    )
}
