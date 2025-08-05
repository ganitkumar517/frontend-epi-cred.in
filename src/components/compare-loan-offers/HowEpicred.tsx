import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter } from 'next/navigation';


const HowEpicred = () => {
    const router = useRouter();

    return (
        <div className='flex flex-col gap-6  mt-6'>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                How EpiCred’s <span className='text-gradient'>  "Compare Loan Offers" Tool Helps?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>We at EpiCred understand that education loan comparison and research is a very hard task. Therefore, we created the Compare Education Loan Offers. It is a simple tool that has a transparent, and student-friendly process.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            View loan offers from all our partner banks and NBFCs in one dashboard
                        </p>,
                        <p>
                            Easily compare interest rates, loan amounts, tenures, and moratorium periods side by side
                        </p>,
                        <p>
                            Get transparent details on collateral requirements, margin money, co-applicant rules, and more
                        </p>,
                        <p>
                            Make faster, more informed decisions without hidden terms or confusing fine print
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <div className='flex flex-col justify-center items-center mt-6'>
                    <button
                        onClick={() => router.push('/compare-loan-offers')}
                        className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    >
                        Explore and Compare Education Loan Offers Now
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HowEpicred