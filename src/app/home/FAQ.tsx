import React from 'react'
import Heading from './Heading'
import FAQAccordion from './FAQAccordion'
import HighLighter from '../../../public/vectors/FAQHighlighter.svg'
import Image from 'next/image'
export default function FAQ() {
    return (
        <div className='mt-36 mb-28'>
            <div className='mb-28 text-center'>
                <Heading startText={"Frequently Asked "} endText={"Questions"} HighLighterComponent={<Image src={HighLighter} className='absolute -right-10 -top-2' alt='highlighter' />} />
            </div>
            <div className='px-20'>
                <FAQAccordion />
            </div>
        </div>
    )
}
