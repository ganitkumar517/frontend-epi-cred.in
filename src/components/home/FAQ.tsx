'use client'
import React, { useEffect, useState } from 'react';
import Heading from './Heading';
import FAQAccordion from './FAQAccordion';
import { faqCategory } from '../../constants/homeConstant';
import { useGetFaqsMutation } from '@/store/api/homeApi';
import Image from 'next/image';

export default function FAQ({ topic }: { topic: string }) {
    const [getFaqs, isLoading] = useGetFaqsMutation()
    const [selectFaqCategories, setSelectFaqCategories] = useState<string>(faqCategory[0]);
    const [faqs, setFaqs] = useState([])

    useEffect(() => {
        (async () => {
            const res = await getFaqs({ category: selectFaqCategories, forTopic: topic })
            setFaqs(res?.data?.data)
        })()
    }, [selectFaqCategories])

    return (
        <div className="mt-36 mb-28">
            <div className=" lg:mb-20 mb-6 text-center   ">
                <Heading startText={"Frequently Asked "} endText={"Questions"} />
            </div>
            <div className="xl:px-14 lg:px-14 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col sm:gap-10 justify-center">
                {/* <div className="flex lg:flex-col xl:flex-col lg:justify-normal justify-between md:justify-evenly gap-7 overflow-auto xl:overflow-hidden lg:overflow-hidden xl:max-w-[500px] lg:max-w-[500px] scroll-hide">
                    {faqCategory.map((ele, index) => (
                        <div
                            key={index}
                            className={`${selectFaqCategories === ele
                                ? 'border-gradient font-bold'
                                : 'border border-secondary-50'
                                } text-[#3A3A3A] w-full px-4 py-1.5 xl:!rounded-lg lg:!rounded-lg !rounded-full xl:py-4 lg:py-4 xl:max-w-[400px] xl:min-w-[350px]   lg:max-w-[400px] lg:min-w-[320px] text-center cursor-pointer xl:h-16 lg:h-16  `}
                            onClick={() => setSelectFaqCategories(ele)}
                        >
                            {ele}
                        </div>
                    ))}
                </div> */}
                 <div className="flex  justify-between md:justify-evenly gap-7 overflow-auto h-[48px] py-0.5  ">
                        {faqCategory.map((ele, index) => (
                            <div
                                key={index}
                                className={`${selectFaqCategories === ele
                                    ? 'border-gradient font-bold'
                                    : 'border border-secondary-50'
                                    } text-[#3A3A3A] w-full px-10 py-2 !rounded-full flex items-center justify-center cursor-pointer `}
                                onClick={() => setSelectFaqCategories(ele)}
                            >
                                {ele}
                            </div>
                        ))}
                    </div>
                <div className='w-full flex flex-col lg:flex-row lg:items-start items-center justify-center lg:pt-5'>
                        <div className='flex flex-col justify-center items-center lg:w-1/2 lg:order-1 order-2 '>
                        <p className='text-gradient text-sm sm:text-xl whitespace-nowrap'>Still have doubts? Scan this QR to reach us.</p>
                        <Image src='/tools/faq.gif.gif' alt="faq-gif" width={500} height={512}/>
                        </div>
                        <div className='lg:w-1/2 lg:order-2 order-1 py-6 lg:py-0'>

                        <FAQAccordion data={faqs} />
                        </div>
                    </div>
            </div>
        </div>
    );
}
