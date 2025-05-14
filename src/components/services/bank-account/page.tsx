'use client'
import Banner from '@/components/common/Banner'
import React, {useRef , useState } from 'react'
import History from '../common/History'
import WhatNeed from './WhatNeed'
import OpenAccount from './OpenAccount'
import HowOpen from './HowOpen'
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';
import WhoChoose from './WhoChoose'
import Nav from '@/components/common/Nav'
import Footer from '@/components/common/Footer'
import FAQ from '@/components/home/FAQ'
import ServiceBanner from '@/components/common/ServiceBanner'
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog'

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}
export default function page() {
    const [applyService, { isLoading }] = useApplyServicesMutation();
     const [isDialogOpen, setIsDialogOpen] = useState(false);
          
            const handleFormClose = () => {
              setIsDialogOpen(false);
            };
    
            const internationalSectionRef = useRef<HTMLDivElement>(null);

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: 'bank-account', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('bank-account service apply successfully!', {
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
                         title="UK Bank Account"
                         listItems={[
                           "Zero Balance Student Accounts",
                           "No Monthly Fees ",
                           "Explore Banks",
                           "Apply now",
                         ]}
                         button1Text="Check Plans"
                         button2Text="Apply Now"
                         rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                          absoluteImageClassName="xl:w-[650px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
                         rightImageSrc="/refer-earn/bank-account.png"
                         absoluteImageSrc="/refer-earn/city.png"
                         onButton1Click={() => {
                            internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                 }}
                                 onButton2Click={() => setIsDialogOpen(true)}
                               />
                           
                               <ClaimFormDialog
                                 isShow={isDialogOpen}
                                 onClose={handleFormClose}
                                 prize="UK Bank Account"
                                 onClickName="UK Bank Account"
                                 leadBySource={
                                   typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                                 }
                               />
                               <div  ref={internationalSectionRef} className='mt-12'>
                    <History
                        heading="Gateway to "
                        highlight="Hassle-free banking"
                        description1="Simplify Money Management During Your UK Journey"
                        description2="A bank account in the UK is a safe place where you can store your money. It allows you to deposit money, withdraw cash, and manage your finances easily. There are different types of bank accounts, like current accounts for everyday transactions and savings accounts for saving money. With EpiCred, you can open a bank account while you are still in India. This way, you will be ready to use your money as soon as you arrive in the UK. "
                    />
                    </div>
                    <History
                        heading="Why Do You Need a "
                        highlight="Bank Account?"
                        description1="Secure, Manage, and Access Funds Effortlessly in the UK"
                        description2="Having a bank account is very important. It helps you manage your money easily. You can pay for things, receive money, and send money home without any hassle. With a bank account, you can apply for loans, mortgages, and other financial products, which can help you achieve your goals. Plus, you can do all of this online! "
                    />
                    <OpenAccount />
                    <WhatNeed />
                    <HowOpen />
                    <WhoChoose />
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Bank Account!" isLoading={isLoading} />
                    <FAQ topic='services/bank-account' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}
