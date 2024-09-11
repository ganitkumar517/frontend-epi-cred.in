import Image from 'next/image'
import React from 'react'
import CheckLoan from '../../../public/tools/check-loan.svg'

const Banner = () => {
    return (
        <div className="bg-white flex flex-col  py-20"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='flex justify-between mx-24'>
                <div className=''>
                    <h1 className='font-bold text-5xl h-[90px] text-gradient text-gradient'>Check Loan 
                    Eligibility</h1>
                    <p className='text-[#020238] font-sarabun text-2xl'>This is just an sop generator which generates the <br/>SOP for the users.</p>
                </div>
                <Image src={CheckLoan} alt="check loan" className='' height={220} width={220} />
            </div>

        </div>
    )
}

export default Banner