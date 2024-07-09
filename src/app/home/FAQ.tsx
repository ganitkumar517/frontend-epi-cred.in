'use client'
import React, { useState } from 'react'
import Heading from './Heading'
import FAQAccordion from './FAQAccordion'
import { FaqData } from './constant';

export default function FAQ() {
    const FaqCategories = Object.keys(FaqData);
    const [selectFaqCategories, setSelectFaqCategories] = useState(FaqCategories[0])
    console.log(selectFaqCategories, "this is a list of")
    return (
        <div className='mt-36 mb-28'>
            <div className='mb-28 text-center  wow animate__animated animate__fadeInUp'>
                <Heading startText={"Frequently Asked "} endText={"Questions"} />
            </div>
            <div className='px-20 flex gap-10 justify-center  wow animate__animated animate__fadeInUp'>
                <div className='flex flex-col gap-7 max-w-[500px]'>
                    {FaqCategories.map((ele) => (
                        <div className={`${selectFaqCategories === ele ? "border-gradient" : "border border-secondary-50 rounded-lg"} py-4 px-52 text-2xl text-center cursor-pointer h-16  wow animate__animated animate__fadeInUp`} onClick={() => setSelectFaqCategories(ele)}>
                            {ele}
                        </div>
                    ))}
                </div>
                <FAQAccordion data={FaqData[selectFaqCategories]} />
            </div>
        </div>
    )
}
