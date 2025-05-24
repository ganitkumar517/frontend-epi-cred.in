'use client'

import React, { useState } from 'react'
import ServiceBanner from '@/components/common/ServiceBanner';
import { useRouter } from 'next/navigation';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import ExploreLoan from './ExploreLoan';
import EducationLoan from './EducationLoan';
import TypesLoan from './TypesLoan';
import TypeProvider from './TypeProvider';
import ComparisonBanks from './ComparisonBanks';
import OurServices from '../abroad-loan/OurServices';
import BestEducationLoan from './BestEducationLoan';
import FinancialService from './FinancialService';
import BankLenders from '@/components/ad-page/BankLenders';
import DocumentLoan from './DocumentLoan';
import RepaymentProcess from './RepaymentProcess';
import CalculateEmi from './CalculateEmi';
import CountryCard from '../abroad-loan/Country';
import Review from '../common/Review';
import Footer from '@/components/common/Footer';
import Nav from '@/components/common/Nav';
import FaqPage from './Faq';
import ApplyEducationLoan from './ApplyEducationLoan';

const page = () => {
     const router = useRouter();
              const [isDialogOpen, setIsDialogOpen] = useState(false);
            
              const handleFormClose = () => {
                setIsDialogOpen(false);
              };
  return (
    <div>
       <Nav>
              <div className="home-page">
       <ServiceBanner
                                            title="Student loan"
                                            listItems={[
                                              "No Credit History Required",
                                              "Build Your U.S. Credit Score from Day One",
                                              "Easy Online Application",
                                              "Exclusive Student Rewards",
                                            ]}
                                            button1Text="Check Eligibility"
                                            button2Text="Apply Now"
                                            rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                             absoluteImageClassName="xl:w-[400px] xl:h-[350px] lg:w-[300px] lg:h-[200px] w-[200px] h-[150px] "
                                            rightImageSrc="/refer-earn/credit-card.png"
                                            absoluteImageSrc="/refer-earn/credit.png"
                                            absoluteImageWidth = {400}
                                            absoluteImageHeight = {400}
                                           onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                                                  onButton2Click={() => setIsDialogOpen(true)}
                                                    />
                                                    <ClaimFormDialog
                                                            isShow={isDialogOpen}
                                                            onClose={handleFormClose}
                                                            prize="Credit-card"
                                                            onClickName="Education-loan"
                                                            leadBySource={
                                                              typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                                                            }
                                                          />
                                                          <ExploreLoan/>
                                                          <EducationLoan/>
                                                          <TypesLoan/>

                                                          <TypeProvider/>
                                                          <BankLenders/>
                                                          <ComparisonBanks/>

                                                          <DocumentLoan/>
                                                          <OurServices/>
                                                          <BestEducationLoan/>
                                                          <FinancialService/>
                                                          <ApplyEducationLoan/>
                                                          <RepaymentProcess/>
                                                          <CalculateEmi/>
                                                          <CountryCard/>
                                                          <Review/>
                                                          <FaqPage/>
                                                          <Footer/>
    </div>
    </Nav>
    </div>
  )
}

export default page
