import Image from 'next/image'
import React from 'react'

export default function Country() {
    return (
        <div className='py-16 px-20 flex flex-col gap-16'>
            <div className='text-4xl font-bold text-center'>Get an Education Loan for Your <span className='text-gradient'>Preferred Country</span></div>
            <div className='flex items-center justify-between'>
                <div className='text-center border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center py-6 w-[196px] px-16 gap-1 text-xl'>
                    <Image src="/explore-more/country/usa.svg" alt="usa-flag" width={64} height={48} />
                    USA
                </div>
                <div className='text-center border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center py-6 w-[196px] px-16 gap-1 text-xl'>
                    <Image src="/explore-more/country/canada.svg" alt="uk-flag" width={64} height={48} />
                    Canada
                </div>
                <div className='text-center border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center py-6 w-[196px] px-16 gap-1 text-xl'>
                    <Image src="/explore-more/country/uk.svg" alt="usa-flag" width={64} height={48} />
                    UK
                </div>
                <div className='text-center border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center py-6 w-[196px] px-16 gap-1 text-xl'>
                    <Image src="/explore-more/country/australia.svg" alt="australia-flag" width={64} height={48} />
                    Australia
                </div>
                <div className='text-center border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center py-6 w-[196px] px-16 gap-1 text-xl'>
                    <Image src="/explore-more/country/ireland.svg" alt="ireland-flag" width={64} height={48} />
                    Ireland
                </div>
                <div className='text-center border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center py-6 w-[196px] px-16 gap-1 text-xl'>
                    <Image src="/explore-more/country/germany.svg" alt="germany-flag" width={64} height={48} />
                    Germany
                </div>
            </div>
        </div>
    )
}
