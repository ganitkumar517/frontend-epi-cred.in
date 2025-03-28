'use client'

import React, { useEffect, useState } from 'react';
import Heading from './Heading';
import FAQAccordion from './FAQAccordion';
import { faqCategory } from '../../constants/homeConstant';
import { useGetFaqsMutation } from '@/store/api/homeApi';
import Image from 'next/image';
import Script from 'next/script';

export default function FAQ({ topic }: { topic: string }) {
    const [getFaqs] = useGetFaqsMutation();
    const [selectFaqCategories, setSelectFaqCategories] = useState<string>(faqCategory[0]);
    const [faqs, setFaqs] = useState([]);

    useEffect(() => {
        (async () => {
            const res = await getFaqs({ category: selectFaqCategories, forTopic: topic });
            setFaqs(res?.data?.data);
        })();
    }, [selectFaqCategories]);

    const faqSchema =
     {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why should I consider taking an education loan?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "An education loan can help you pursue higher education without worrying about upfront costs. It allows you to focus on your studies while covering expenses like tuition, books, and living costs, which you can repay after securing a job."
                }
            },
            {
                "@type": "Question",
                "name": "What is EpiCred?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "EpiCred is an education loan aggregator that helps students find and compare education loans from multiple banks and financial institutions."
                }
            },{ 

                "@type": "Question", 
            
                "name": "Why should I use EpiCred to find an education loan?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "EpiCred provides a comprehensive comparison of loan products, helping you find the best interest rates, terms, and conditions tailored to your needs." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "How does EpiCred simplify the loan process?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "EpiCred streamlines the loan application process by offering a one-stop platform to compare, apply, and track your education loan from various lenders." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Can EpiCred assist with loan documentation and approval?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Yes, EpiCred provides guidance on required documentation and helps facilitate the loan approval process with the chosen lender." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Is EpiCred's loan application process secure?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Absolutely. EpiCred uses advanced encryption and security measures to protect your personal and financial information throughout the application process." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Does EpiCred charge any fees for its services?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "EpiCred does not charge any fees for using its services. It earns through partnerships with financial institutions." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "How does EpiCred ensure that I get the best loan offer?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "EpiCred partners with a wide range of banks and financial institutions, allowing you to compare various loan options and select the one that best fits your requirements." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Who is eligible for an education loan?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Students who have secured admission to recognized institutions for higher studies in India or abroad are generally eligible. Some banks may also require a co-applicant, like a parent or guardian. However, you can get your loan sanctioned even before you have received the admit." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "What types of courses can be funded by an education loan?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Education loans typically cover a wide range of courses, including undergraduate, postgraduate, professional, and diploma courses in both India and abroad. Recently, banks, NBFCs, and fintech companies have started offering education loans for skill development courses as well." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Can working professionals apply for an education loan?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Yes, working professionals can apply for an education loan if they plan to pursue further studies." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "How much can I borrow through an education loan?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "The loan amount varies depending on the bank and the course. Generally, you can borrow up to 80% of your total cost from government banks and up to 100% from NBFCs and private banks." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Does the loan cover living expenses as well?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Yes, most education loans cover living expenses such as accommodation, food, travel, and other personal expenses, in addition to tuition fees." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "What is the interest rate on education loans?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Interest rates vary by bank but typically range from 10% to 13%, depending on the loan amount, applicant profile, and the country of study." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "When does the repayment period start?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Repayment usually starts 6-12 months after course completion." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Is collateral required for an education loan?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Loans from government banks up to ₹7.5 lakhs generally don’t require collateral. Loans above this amount usually require collateral like property, fixed deposits, or insurance." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Can EpiCred assist with loan documentation and approval?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Yes, EpiCred provides guidance on required documentation and helps facilitate the loan approval process with the chosen lender." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Does EpiCred charge any fees for its services?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "EpiCred does not charge any fees for using its services. It earns through partnerships with financial institutions." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Is EpiCred's loan application process secure?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Absolutely. EpiCred uses advanced encryption and security measures to protect your personal and financial information throughout the application process." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "Can EpiCred help with loans for studies abroad?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "Yes, EpiCred offers a range of loan options for both domestic and international education, helping you find the best financing for your studies abroad." 
            
                } 
            
              },{ 
            
                "@type": "Question", 
            
                "name": "How does EpiCred ensure that I get the best loan offer?", 
            
                "acceptedAnswer": { 
            
                  "@type": "Answer", 
            
                  "text": "EpiCred partners with a wide range of banks and financial institutions, allowing you to compare various loan options and select the one that best fits your requirements." 
            
                } 
            
              },{
                "@type": "Question",
                "name": "What happens if the borrower defaults?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In case of default, the bank may take legal action and enforce the collateral, if any, to recover the dues."
                }
            }
        ]
      };

    return (
        <div className="mt-20 mb-28">
            <div className="lg:mb-20 mb-6 text-center">
                <Heading startText={"Frequently Asked "} endText={"Questions"} />
            </div>
            <div className="xl:px-14 lg:px-14 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col sm:gap-10 justify-center">
                <div className="flex justify-between md:justify-evenly gap-7 overflow-auto h-[48px] py-0.5">
                    {faqCategory.map((ele, index) => (
                        <div
                            key={index}
                            className={`${selectFaqCategories === ele
                                ? 'border-gradient font-bold'
                                : 'border border-secondary-50'
                                } text-[#3A3A3A] w-full px-10 py-2 !rounded-full flex items-center justify-center cursor-pointer`}
                            onClick={() => setSelectFaqCategories(ele)}
                        >
                            {ele}
                        </div>
                    ))}
                </div>
                <div className='w-full flex flex-col lg:flex-row lg:items-start items-center justify-center lg:pt-5'>
                    <div className='flex flex-col justify-center items-center lg:w-1/2 lg:order-1 order-2'>
                        <p className='text-gradient text-sm sm:text-xl whitespace-nowrap'>Still have doubts? Scan this QR to reach us.</p>
                        <Image src='/tools/faq.gif' alt="faq-gif" width={500} height={512} />
                    </div>
                    <div className='lg:w-1/2 lg:order-2 order-1 py-6 lg:py-0'>
                        <FAQAccordion data={faqs} />
                    </div>
                </div>
            </div>

            <script  type="application/ld+json"  dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}>
              
            </script>
        </div>
    );
}