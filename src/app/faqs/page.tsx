'use client'
import Footer from '@/components/common/Footer'
import React, { useEffect, useState } from 'react'
import { faqCategory } from '../../constants/homeConstant';
import FAQAccordions from './FAQAccordians';
import Nav from '@/components/common/Nav';
import { useGetFaqsMutation } from '@/store/api/homeApi';


const page = () => {
    const [getFaqs, isLoading] = useGetFaqsMutation()
    const [selectFaqCategories, setSelectFaqCategories] = useState<string>(faqCategory[0]);
    const [faqs, setFaqs] = useState([])


    useEffect(() => {
        (async () => {
            const res = await getFaqs({ category: selectFaqCategories, forTopic: 'home-page' })
            setFaqs(res?.data?.data)
        })()
    }, [selectFaqCategories])

    return (
        <Nav>

            <div className='home-page'>
                <div
                    className="bg-white flex flex-col gap-12 py-20 items-center text-center md:text-start"
                    style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                    <h1 className='text-6xl font-bold text-gradient'>Frequently Asked Questions</h1>
                    <p>Have any questions? We're here to assist you.</p>
                </div>

                <div className="xl:px-14 lg:px-14 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col gap-10 justify-center">
                    <div className="flex  justify-between md:justify-evenly gap-7 overflow-auto h-[48px]  ">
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
                    <div className='w-full flex items-center justify-center '>
                        <FAQAccordions data={faqs} />
                    </div>
                </div>
            </div>
            <Footer />
        </Nav>
    )
}

export default page