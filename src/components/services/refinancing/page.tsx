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
import Introducation from './Introducation';
import StudentWork from './StudentWork';
import Types from './Types';
import BenefitsRefinance from './BenefitsRefinance';
import Eligibilty from './Eligibilty';
import Documents from './Documents';
import FactorsRefinance from './FactorsRefinance';
import OurServices from '../abroad-loan/OurServices';
import CountryCard from '../abroad-loan/Country';
import FaqPage from './Faq';
import ProcesssRefinance from './ProcessRefinance';
import FinancialService from '../student-loan/FinancialService';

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
                                 absoluteImageClassName="xl:w-[500px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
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
                                        <Introducation/>
                    <History
                        heading="What is "
                        highlight="Education Loan Refinancing?"
                        description1= "Education loan refinancing is the process of taking out a new loan at a reduced interest rate to pay off the existing education loan. Refinancing aims to reduce your interest rate thus effectively saving money in the long run. When students refinance their loans to a new lender, they pay off the entire principal amount and the interest accrued to the previous lender. Subsequently, any further payments are made to the new lender until the balance is fully paid off"  
                        description2="This allows students to switch to a loan with more favourable terms than their current one. Most Indian sector banks both public and private and NBFCs offer refinancing of education loans. "
                    />
                    <StudentWork/>
                    <Types/>
                    <BenefitsRefinance/>
                    <Eligibilty/>
                    <Documents/>
                    <ProcesssRefinance/>
                    <FinancialService/>
                    <FactorsRefinance/>
                    <OurServices/>
                    <CountryCard/>
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Refinancing (Balance Transfer)!" isLoading={isLoading} />
                    <FaqPage/>
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
