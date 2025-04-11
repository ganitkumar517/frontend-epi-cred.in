'use client'
import Banner from '@/components/common/Banner'
import React, { useState } from 'react'
import History from '../common/History'
// import WhatNeed from './WhatNeed'
// import OpenAccount from './OpenAccount'
// import HowOpen from './HowOpen'
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';
// import WhoChoose from './WhoChoose'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import FAQ from '@/components/home/FAQ'
import HowTransfer from './HowTransfer';
import BalanceTransfer from './BalanceTransfer';
import ServiceBanner from '@/components/common/ServiceBanner';
import { useRouter } from 'next/navigation';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}
export default function page() {
    const [applyService, { isLoading }] = useApplyServicesMutation();
     const router = useRouter();
        const [isDialogOpen, setIsDialogOpen] = useState(false);
      
        const handleFormClose = () => {
          setIsDialogOpen(false);
        };

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: 'refinancing', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('refinancing service apply successfully!', {
                    style: {
                        marginTop: '80px'
                    }
                }
                )
            })
            .catch(err => {
                toast.error(err?.data?.message, {
                    style: {
                        marginTop: '80px'
                    }
                })
            })
    }

    return (
        <div>
            <Nav>
                <div className='home-page'>
                     <ServiceBanner
                                title="REFINANCING"
                                listItems={[
                                  "Lowest Interest Rates for Existing Loans",
                                  "Reduce Your Monthly Emi Burden",
                                  "Flexible Repayment Options",
                                  "Transfer Your Loan to Better Lenders",
                                ]}
                                button1Text="Check Eligibility"
                                button2Text="Apply Now"
                                rightImageSrc="/refer-earn/banner-pic.png"
                                absoluteImageSrc="/refer-earn/refinancing.png"
                                rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                 absoluteImageClassName="xl:w-[500px] xl:h-[450px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
                                absoluteImageWidth={500}
                                absoluteImageHeight={500}
                                onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                                onButton2Click={() => setIsDialogOpen(true)}
                                  />
                                  <ClaimFormDialog
                                          isShow={isDialogOpen}
                                          onClose={handleFormClose}
                                          prize="Refinancing"
                                          onClickName="Refinancing"
                                          leadBySource={
                                            typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                                          }
                                        />
                    <History
                        heading="What is "
                        highlight="Balance Transfer?"
                        description1= "Simplify Loan Repayments by Moving to Better Terms"  
                        description2="A balance transfer of an education loan means moving your loan from one bank to another. This is often done to get a lower interest rate. With this transfer, students can also ask for extra money if they need it. "
                    />
                    <History
                        heading="Why Consider a "
                        highlight="Balance Transfer?"
                        description1="Lower Interest Rates and Improved Financial Flexibility"  
                        description2="Sometimes, students take loans without checking all their options. They might miss out on benefits like lower interest rates or tax savings. For example, loans from many non-banking financial companies (NBFCs) don’t qualify for tax benefits under Section 80E of the Income Tax Act, except for HDFC Credila. So, many students choose to transfer their loans from NBFCs to private banks. "
                    />
                    <HowTransfer />
                    <History
                        heading="Benefits of a "
                        highlight="Balance Transfer?"
                        description1=" Save More, Pay Less, and Manage Your Loan Efficiently "
                        description2=" "
                    />
                    <BalanceTransfer />
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Refinancing (Balance Transfer)!" isLoading={isLoading} />
                    <FAQ topic='services/refinancing' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
