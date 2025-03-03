'use client'
import Footer from '@/components/common/Footer'
import React, { useEffect, useState } from 'react'
import { faqCategory } from '../../constants/homeConstant';
import FAQAccordions from './FAQAccordians';
import Banner from '../../components/common/Banner';
import Nav from '@/components/common/Nav';
import { useGetFaqsMutation } from '@/store/api/homeApi';
import Image from 'next/image';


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
<head>
                <title>FAQs – Get Answers to Your Education Loan & Study Abroad Queries</title>
                <meta
                    name="description"
                    content="Find answers to common questions about education loans, eligibility, repayment, and studying abroad. Explore EpiCred’s FAQs for quick and clear information."
                />
                <meta
                    property="og:title"
                    content="FAQs – Get Answers to Your Education Loan & Study Abroad Queries"
                />
                <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/ru56jofa300126fxdp0i.svg"/>
                <meta
                    property="og:description"
                    content="Find answers to common questions about education loans, eligibility, repayment, and studying abroad. Explore EpiCred’s FAQs for quick and clear information."
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/faqs" />
            </head>
            <div className='home-page'>
                <Banner title={<>Frequently Asked Questions</>}
                    description={<>Have any questions? We're here to assist you.</>}
                    imageSrc="/services/faq.svg"
                />

                <div className="xl:px-14 lg:px-14 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col gap-10 justify-center">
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
                    <div className='w-full flex flex-col lg:flex-row lg:items-start items-center justify-center'>
                        <div className='flex flex-col justify-center items-center lg:w-1/2 lg:order-1 order-2 '>
                            <p className='text-gradient text-sm sm:text-xl whitespace-nowrap'>Still have doubts? Scan this QR to reach us.</p>
                            <Image src='/tools/faq.gif' alt="faq-gif" width={500} height={512} />
                        </div>
                        <div className='lg:w-1/2 lg:order-2 order-1 py-6 lg:py-0'>

                            <FAQAccordions data={faqs} />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </Nav>
    )
}

export default page