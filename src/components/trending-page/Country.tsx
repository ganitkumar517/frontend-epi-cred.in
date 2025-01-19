import Image from 'next/image'
import React, { useState } from 'react'

export default function Country() {
    const [seeMore, setSeeMore] = useState(false);
    return (
        <div className='lg:py-16 py-10 lg:px-20 px-4 flex flex-col gap-16'>
            <div className='md:text-4xl text-xl font-bold text-center'>Get an Education Loan for Your <span className='text-gradient'>Preferred Country</span></div>
            <div className='grid grid-cols-3 gap-6 xl:grid-cols-6 items-center justify-between'>
                <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                    <Image src="/explore-more/country/usa.svg" alt="usa-flag" width={64} height={48} />
                    USA
                </div>
                <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                    <Image src="/explore-more/country/canada.svg" alt="uk-flag" width={64} height={48} />
                    Canada
                </div>
                <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                    <Image src="/explore-more/country/uk.svg" alt="usa-flag" width={64} height={48} />
                    UK
                </div>
                <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                    <Image src="/explore-more/country/australia.svg" alt="australia-flag" width={64} height={48} />
                    Australia
                </div>
                <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                    <Image src="/explore-more/country/ireland.svg" alt="ireland-flag" width={64} height={48} />
                    Ireland
                </div>
                <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                    <Image src="/explore-more/country/germany.svg" alt="germany-flag" width={64} height={48} />
                    Germany
                </div>
            </div>
            {seeMore &&
                <div className='grid grid-cols-3 gap-6 xl:grid-cols-6 items-center justify-between -mt-10'>
                    <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                        <Image src="/explore-more/country/france.svg" alt="usa-flag" width={64} height={48} />
                        France
                    </div>
                    <div className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[196px] md:px-16 px-7  gap-1 text-[10px] md:text-xl'>
                        <Image src="/explore-more/country/japan.svg" alt="uk-flag" className='shadow' width={64} height={48} />
                        Japan
                    </div>
                </div>
            }
            {!seeMore &&
                <p className='text-end text-sm md:text-base -mt-10 md:mr-4 lg:mr-10 mr-0 xl:mr-0 hover:text-blue-600 cursor-pointer hover:underline' onClick={() => setSeeMore(true)}>and more....</p>
            }
        </div>
    )
}
