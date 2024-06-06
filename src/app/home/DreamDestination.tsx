import React from 'react'
import Australia from '../../../public/country-image/Australia.svg'
import Cananda from '../../../public/country-image/Canada.svg'
import France from '../../../public/country-image/France.svg'
import Germany from '../../../public/country-image/Germany.svg'
import Ireland from '../../../public/country-image/Ireland.svg'
import Japan from '../../../public/country-image/Japan.svg'
import UK from '../../../public/country-image/UK.svg'
import US from '../../../public/country-image/US.svg'
import Image from 'next/image'
import Heading from './Heading'

export default function DreamDestination() {
    return (
        <div className='mt-16 py-16 bg-custom-gradient flex flex-col justify-center items-center'>
            <div className='mb-28 text-center'>
                <Heading startText={"Loan for your dream"} endText={"destination"} />
                <p className='text-xl mt-6'>You can choose from top countries for your dream </p>
            </div>
            <div className='grid grid-cols-4 gap-6 p-4 justify-center px-20'>
                <Image src={Germany} />
                <Image src={UK} />
                <Image src={US} />
                <Image src={France} />
                <Image src={Cananda} />
                <Image src={Australia} />
                <Image src={Ireland} />
                <Image src={Japan} />
            </div>
        </div>
    )
}
