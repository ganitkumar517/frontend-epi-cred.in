'use client'
import React, { useRef, useState } from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import History from '../common/History';
import WhyUsBlocked from './WhyUsBlocked';
import StepBlocked from './StepBlocked';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';
import ServiceBanner from '@/components/common/ServiceBanner';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import NeedBlock from './NeedBlock';
import OpenBlock from './OpenBlock';
import ActivateBlock from './ActivateBlock';
import ListBlock from './ListBlock';
import ChooseBlock from './ChooseBlock';
import EssentialBlock from './EssentialBlock';
import OurServices from '../abroad-loan/OurServices';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();
     const [isDialogOpen, setIsDialogOpen] = useState(false);
                  
                    const handleFormClose = () => {
                      setIsDialogOpen(false);
                    };
            
                    const internationalSectionRef = useRef<HTMLDivElement>(null);

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: 'blocked-account', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('blocked-account service apply successfully!', {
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
                                             title="Block Account"
                                             listItems={[
                                               "Essential for German Student Visa",
                                               "Easy Online Setup",
                                               "Fast Processing & Approval",
                                               "Government-Approved Providers",
                                             ]}
                                             button1Text="Start Application"
                                             button2Text="Know more"
                                             rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                                              absoluteImageClassName="xl:w-[650px] xl:h-[200px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
                                             rightImageSrc="/refer-earn/block-account.png"
                                             absoluteImageSrc="/refer-earn/germany.png"
                                           onButton1Click={() => {
                                                                               internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                                                                    }}
                                                                                    onButton2Click={() => setIsDialogOpen(true)}
                                                                                  />
                                                                              
                                                                                  <ClaimFormDialog
                                                                                    isShow={isDialogOpen}
                                                                                    onClose={handleFormClose}
                                                                                    prize="Block Account"
                                                                                    onClickName="Block Account"
                                                                                    leadBySource={
                                                                                      typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                                                                                    }
                                                                                  />
                                                                                  <div  ref={internationalSectionRef} className='mt-12'>
                    <History
                        heading="What is "
                        highlight="Blocked account?"
                        description1=" "
                        description2="A Blocked Account in Germany, also known as 'Sperrkonto' is required to prove that applicants have enough financial resources to sustain their living expenses. The account 'blocks' a certain amount of funds as directed by German authorities. You can make monthly withdrawals up to a specified limit from the account. It is usually opened for one- two years, but applicants can apply for an extension. A blocked account is one of the best ways of proving your financial means to German authorities. The main advantage of using a blocked account is its reliability and universal acceptance."
                    />
                    </div>
                    <NeedBlock/>
                    {/* <History
                        heading="Why is a"
                        highlight="blocked account required??"
                        description1="Essential for Visa Approval and Living Expenses"
                        description2="The primary purpose of a blocked account is to demonstrate to the foreign government that you have sufficient financial resources to support yourself during your studies. It helps to prevent students from becoming a financial burden on the host country. "
                    /> */}
                    <OpenBlock/>
                    <EssentialBlock/>
                    <ActivateBlock/>
                    <ListBlock/>
                    <WhyUsBlocked />
                    <ChooseBlock/>
                    {/* <StepBlocked /> */}
                    <OurServices/>
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Block Account (Germany)!" isLoading={isLoading} />
                    {/* <FAQ topic='services/blocked-account' /> */}
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
