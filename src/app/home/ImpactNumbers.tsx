import React from 'react'
import RatingSection from './RatingSection'
import GlobeIcon from '../../../public/image/Globe.svg'
import StudentIcon from '../../../public/image/Students.svg'
import Image from 'next/image'
import Heading from './Heading'
import HighLighter from '../../../public/vectors/ImpactCrown.svg'
export default function ImpactNumbers() {
    return (
        <div className='mt-10 bg-neutral-50 py-16 px-20'>
            <div className='text-center mb-28'>
                <Heading startText={"Impactful numbers of"} endText={"EpiCred"} HighLighterComponent={<Image src={HighLighter} className='absolute right-[34%] -top-20' />} />
                <p className='text-xl mt-4'>Turning your study abroad dream into reality </p>
            </div>
            <div className='flex justify-center items-center gap-16'>
                <div className='grid grid-cols-2 gap-28'>
                    <RatingSection number={"350+"} numberText={"crore"} description={"total loan amount disbursed"}></RatingSection>
                    <RatingSection number={"99.9 %"} numberText={"success rate"} description={"to get a successful loan"}></RatingSection>
                    <RatingSection number={"4.8+"} numberText={"rating"} description={"on Google by our students"}></RatingSection>
                    <RatingSection number={"12+"} numberText={"countries"} description={"where our students are studying"}></RatingSection>
                </div>
                <div className='relative'>
                    <Image src={GlobeIcon} className='' />
                    <Image src={StudentIcon} className='absolute bottom-7 left-[100px]' />
                </div>
            </div>
        </div>
    )
}
