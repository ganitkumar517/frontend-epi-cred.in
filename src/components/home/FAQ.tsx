'use client'
import React, { useEffect, useState } from 'react';
import Heading from './Heading';
import FAQAccordion from './FAQAccordion';
import { faqCategory } from '../../constants/homeConstant';
import { useGetFaqsMutation } from '@/store/api/homeApi';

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
            <div className="xl:mb-28 lg:mb-28 mb-6 text-center  wow animate__animated animate__fadeInUp">
                <Heading startText={"Frequently Asked "} endText={"Questions"} />
            </div>
            <div className="xl:px-20 lg:px-20 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col xl:flex-row lg:flex-row gap-10 justify-center  wow animate__animated animate__fadeInUp">
                <div className="flex lg:flex-col xl:flex-col lg:justify-normal justify-between md:justify-evenly gap-7 overflow-auto xl:overflow-hidden lg:overflow-hidden xl:max-w-[500px] lg:max-w-[500px] scroll-hide">
                    {faqCategory.map((ele, index) => (
                        <div
                            key={index}
                            className={`${selectFaqCategories === ele
                                ? 'border-gradient font-bold'
                                : 'border border-secondary-50'
                                } text-[#3A3A3A] w-full px-4 py-1.5 xl:!rounded-lg lg:!rounded-lg !rounded-full xl:py-4 lg:py-4 xl:max-w-[400px] xl:min-w-[350px]   lg:max-w-[400px] lg:min-w-[320px] text-center cursor-pointer xl:h-16 lg:h-16 wow animate__animated animate__fadeInUp`}
                            onClick={() => setSelectFaqCategories(ele)}
                        >
                            {ele}
                        </div>
                    ))}
                </div>
                <FAQAccordion data={faqs} />
            </div>
        </div>
    );
}
