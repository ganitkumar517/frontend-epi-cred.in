'use client'
import React from 'react'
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

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();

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
                                             rightImageSrc="/refer-earn/banner-pic.png"
                                             absoluteImageSrc="/refer-earn/germany.png"
                                           />
                    <History
                        heading="What is "
                        highlight="blocked account?"
                        description1="Your Financial Proof for Studying in Germany"
                        description2="A blocked account is a type of bank account that is restricted in terms of how the funds can be used. It's often required by foreign governments, like Germany and Belgium, for students who wish to obtain a visa to study in their country. EpiCred is your trusted partner for securing a blocked account in Germany. We simplify the process, providing expert guidance and support to Indian students. Partnered with Coracle, a leading provider of blocked account services, we offer comprehensive solutions for your German study visa. Let us handle the complexities, so you can focus on your academic goals. "
                    />
                    <History
                        heading="Why is a"
                        highlight="blocked account required??"
                        description1="Essential for Visa Approval and Living Expenses"
                        description2="The primary purpose of a blocked account is to demonstrate to the foreign government that you have sufficient financial resources to support yourself during your studies. It helps to prevent students from becoming a financial burden on the host country. "
                    />
                    <WhyUsBlocked />
                    <StepBlocked />
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Block Account (Germany)!" isLoading={isLoading} />
                    <FAQ topic='services/blocked-account' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
