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
                    <Banner title={<>Block Account (Germany)</>}
                        description={<>Get your German account Fast, Easy, Hassle-Free</>}
                        imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/services/lpqfq8k94e8vyk581w6k.svg"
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
