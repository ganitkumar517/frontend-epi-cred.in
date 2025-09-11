'use client'

import React, { useEffect, useState } from 'react';
import Heading from './Heading';
import FAQAccordion from './FAQAccordion';
import { faqCategory } from '../../constants/homeConstant';
import { useGetFaqsMutation } from '@/store/api/homeApi';
import Image from 'next/image';
import Script from 'next/script';
import { Accordion, AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add'; // Import AddIcon
import RemoveIcon from '@mui/icons-material/Remove'; // Import RemoveIcon


export default function FaqNew({ topic }: { topic: string }) {
    const [collapsed, setCollapsed] = React.useState<number[]>([]);

    const handleToggle = (index: number) => {
        setCollapsed((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };
    const FaqData = [
        {
            question: "Why should I consider taking an education loan?",
            answer:
                "An education loan can help you pursue higher education without worrying about upfront costs. It allows you to focus on your studies while covering expenses like tuition, books, and living costs, which you can repay after securing a job.",
        },
        {
            question: "What is EpiCred?",
            answer:
                "EpiCred is an education loan aggregator that helps students find and compare education loans from multiple banks and financial institutions.",
        },
        {
            question: "Why should I use EpiCred to find an education loan?",
            answer:
                "EpiCred provides a comprehensive comparison of loan products, helping you find the best interest rates, terms, and conditions tailored to your needs.",
        },
        {
            question: "How does EpiCred simplify the loan process?",
            answer:
                "EpiCred streamlines the loan application process by offering a one-stop platform to compare, apply, and track your education loan from various lenders.",
        },
        {
            question: "Does EpiCred charge any fees for its services?",
            answer:
                "EpiCred does not charge any fees for using its services. It earns through partnerships with financial institutions."
        },
        {
            question: "How does EpiCred ensure that I get the best loan offer?",
            answer:
                "EpiCred partners with a wide range of banks and financial institutions, allowing you to compare various loan options and select the one that best fits your requirements."
        },
        {
            question: "Can EpiCred assist with loan documentation and approval?",
            answer:
                "Yes, EpiCred provides guidance on required documentation and helps facilitate the loan approval process with the chosen lender.",
        },
        {
            question: "Is EpiCred's loan application process secure?",
            answer:
                "Absolutely. EpiCred uses advanced encryption and security measures to protect your personal and financial information throughout the application process.",
        },
    ];



    return (
        <div className="mt-20 mb-28">
            <div className="lg:mb-20 mb-6 text-center">
                <Heading startText={"Frequently Asked "} endText={"Questions"} />
            </div>
            <div className="xl:px-14 lg:px-14 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col sm:gap-10 justify-center">
                <div className='w-full flex flex-col lg:flex-row  items-center justify-center lg:pt-5'>
                    <div className='lg:w-1/2 space-y-2 py-6 lg:py-0'>
                        {FaqData.map((item, index) => {
                            const isCollapsed = collapsed.includes(index);
                            return (
                                <Accordion
                                    key={index}
                                    disableGutters
                                    elevation={0}
                                    expanded={!isCollapsed} // reverse: default open
                                    onChange={() => handleToggle(index)}
                                    className="px-4 py-[4px] border border-secondary-50 bg-[#1D3357] w-full !rounded-3xl"
                                >
                                    <AccordionSummary
                                        aria-controls={`panel${index}-content`}
                                        id={`panel${index}-header`}
                                        sx={{
                                            borderBottom: !isCollapsed ? '1px solid #e6e6e6' : 'none',
                                            display: 'flex',
                                            alignItems: 'start',
                                            justifyContent: 'space-between',
                                        }}
                                        className="border border-secondary-50"
                                    >
                                        <Typography
                                            variant="h3"
                                            className={`${!isCollapsed ? '!font-bold' : 'font-normal'
                                                } text-white !text-base !font-sarabun`}
                                            sx={{ width: '100%', flexShrink: 0 }}
                                        >
                                            {item.question}
                                        </Typography>
                                        <span className="text-xl font-bold -ml-3">
                                            {!isCollapsed ? (
                                                <RemoveIcon className="text-white border border-white rounded-full" />
                                            ) : (
                                                <AddIcon className="text-white border border-white rounded-full" />
                                            )}
                                        </span>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Typography className="text-white !font-sarabun !text-sm">
                                            {item.answer}
                                        </Typography>
                                    </AccordionDetails>
                                </Accordion>
                            );
                        })}
                    </div>
                    <div className='flex flex-col justify-center items-center lg:w-1/2 '>
                        <Image src='https://res.cloudinary.com/dydvnnl6r/image/upload/v1757329718/faq_exggcs.gif' alt="faq-gif" width={500} height={512} />
                        <p className='text-gradient text-base lg:text-xl '>Still have doubts?</p>
                        <p className='text-sm  max-w-[400px] text-center'>Scan this QR to reach us to WhatsApp and get answers to all your queries.</p>
                    </div>
                </div>
            </div>


        </div>
    );
}