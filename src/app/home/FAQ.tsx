import React from 'react'
import Heading from './Heading'
import FAQAccordion from './FAQAccordion'

export default function FAQ() {
    return (
        <div className='mt-36 mb-28'>
            <div className='mb-28 text-center'>
                <Heading startText={"Frequently Asked "} endText={"Questions"} />
            </div>
            <div className='px-20'>
                <FAQAccordion />
            </div>
        </div>
    )
}
