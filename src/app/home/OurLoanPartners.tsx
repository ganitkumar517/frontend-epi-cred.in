import React from 'react'
import AuxiloBank from '../../../public/bank-logo/auxilo.svg'
import Avanse from '../../../public/bank-logo/avanse.svg'
import Bob from '../../../public/bank-logo/bob.svg'
import Idfc from '../../../public/bank-logo/idfc.svg'
import Prodigy from '../../../public/bank-logo/prodigy.svg'
import Propelld from '../../../public/bank-logo/propelld.svg'
import Image from 'next/image'

export default function OurLoanPartners() {
    return (
        <div className='flex justify-center flex-col text-center gap-24 bg-[#F5F6F7] py-14'>
            <span className='font-bold text-4xl'>
                Our loan <span className='text-primary-300 ml-1'>partners</span>
            </span>
            <div className='flex justify-evenly'>
                <Image src={AuxiloBank} />
                <Image src={Avanse} />
                <Image src={Idfc} />
                <Image src={Propelld} />
                <Image src={Prodigy} />
                <Image src={Bob} />

            </div>
        </div>
    )
}
