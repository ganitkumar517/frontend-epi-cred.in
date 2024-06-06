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
        <div className='flex justify-center flex-col text-center gap-24 bg-[#F5F6F7] py-14 w-full overflow-hidden'>
            <span className='font-bold text-4xl'>
                Our loan <span className='text-primary-300 ml-1'>partners</span>
            </span>
            <div className='flex justify-evenly animation gap-28 '>
                <Image src={AuxiloBank} alt="Auxilo Bank" className="logo" />
                <Image src={Avanse} alt="Avanse" className="logo" />
                <Image src={Idfc} alt="IDFC" className="logo" />
                <Image src={Propelld} alt="Propelld" className="logo" />
                <Image src={Prodigy} alt="Prodigy" className="logo" />
                <Image src={Bob} alt="Bank Of Baroda" className="logo" />
                <Image src={AuxiloBank} alt="Auxilo Bank" className="logo" />
                <Image src={Avanse} alt="Avanse" className="logo" />
                <Image src={Idfc} alt="IDFC" className="logo" />
                <Image src={Propelld} alt="Propelld" className="logo" />
                <Image src={Prodigy} alt="Prodigy" className="logo" />
                <Image src={Bob} alt="Bank Of Baroda" className="logo" />
                <Image src={AuxiloBank} alt="Auxilo Bank" className="logo" />
                <Image src={Avanse} alt="Avanse" className="logo" />
                <Image src={Idfc} alt="IDFC" className="logo" />
                <Image src={Propelld} alt="Propelld" className="logo" />
                <Image src={Prodigy} alt="Prodigy" className="logo" />
                <Image src={Bob} alt="Bank Of Baroda" className="logo" />
                <Image src={AuxiloBank} alt="Auxilo Bank" className="logo" />

            </div>
        </div>
    )
}
