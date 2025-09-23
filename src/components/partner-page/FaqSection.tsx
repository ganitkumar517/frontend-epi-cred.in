'use client'

import React, { useEffect, useState } from 'react';
import Heading from './Heading';
import { faqCategory } from '../../constants/homeConstant';
import { useGetFaqsMutation } from '@/store/api/homeApi';
import Image from 'next/image';
import Script from 'next/script';
import { Accordion, AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add'; // Import AddIcon
import RemoveIcon from '@mui/icons-material/Remove'; // Import RemoveIcon


export default function FaqSection() {
    const [collapsed, setCollapsed] = React.useState<number[]>([]);

    const handleToggle = (index: number) => {
        setCollapsed((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };
    const FaqData = [
        {
            question: "Is the EMI really no-cost for parents and students?",
            answer:
                "Yes, Epicred’s EMI option is completely no-cost for parents and students. Institutes receive the full fee upfront, while students repay in easy monthly installments without any hidden charges.",
        },
        {
            question: "Is the EMI really no-cost for parents and students?",
            answer:
                "Yes, Epicred’s EMI option is completely no-cost for parents and students. Institutes receive the full fee upfront, while students repay in easy monthly installments without any hidden charges.",
        },
        {
            question: "Is the EMI really no-cost for parents and students?",
            answer:
                "Yes, Epicred’s EMI option is completely no-cost for parents and students. Institutes receive the full fee upfront, while students repay in easy monthly installments without any hidden charges.",
        },
        {
            question: "Is the EMI really no-cost for parents and students?",
            answer:
                "Yes, Epicred’s EMI option is completely no-cost for parents and students. Institutes receive the full fee upfront, while students repay in easy monthly installments without any hidden charges.",
        },
        {
            question: "Is the EMI really no-cost for parents and students?",
            answer:
                "Yes, Epicred’s EMI option is completely no-cost for parents and students. Institutes receive the full fee upfront, while students repay in easy monthly installments without any hidden charges."
        },
    ];



    return (
        <div className="flex flex-col lg:gap-16 gap-6 py-6 lg:py-12 md:gap-12 md:py-12">
            <div className="text-center">
                <Heading startText={"Frequently Asked "} endText={"Questions"} />
            </div>
            <div className="xl:px-14 lg:px-14 px-2.5 xl:text-xl lg:text-xl text-base flex flex-col sm:gap-10 justify-center">
                <div className='w-full flex flex-col lg:flex-row  items-center justify-center lg:pt-5'>
                    <div className='lg:max-w-5xl space-y-5 py-6 lg:py-0'>
                        {FaqData.map((item, index) => {
                            const isCollapsed = collapsed.includes(index);
                            return (
                                <Accordion
                                    key={index}
                                    disableGutters
                                    elevation={0}
                                    expanded={!isCollapsed} // reverse: default open
                                    onChange={() => handleToggle(index)}
                                    className="px-4 py-[4px] border border-secondary-50 !bg-[#F6EEFF] w-full !rounded-3xl"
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
                                                } text-[#5D38DE] !text-base !font-sarabun pr-5`}
                                            sx={{ width: '100%', flexShrink: 0 }}
                                        >
                                            {item.question}
                                        </Typography>
                                        <span className="text-xl font-bold -ml-3">
                                            {!isCollapsed ? (
                                                <RemoveIcon className="text-[#5D38DE] border border-[#5D38DE] rounded-full" />
                                            ) : (
                                                <AddIcon className="text-[#5D38DE] border border-[#5D38DE] rounded-full" />
                                            )}
                                        </span>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Typography className="text-black !font-sarabun !text-sm text-justify">
                                            {item.answer}
                                        </Typography>
                                    </AccordionDetails>
                                </Accordion>
                            );
                        })}
                    </div>

                </div>
            </div>


        </div>
    );
}