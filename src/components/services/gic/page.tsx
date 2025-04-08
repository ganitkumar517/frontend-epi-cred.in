'use client'
import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import History from '../common/History';
import WhyUsGic from './WhyUsGic';
import StepGic from './StepGic';
import GicWorking from './GicWorking';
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
        applyService({ ...values, service: 'Gic', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('credit-card service apply successfully!', {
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
                                                                title="GIC ACCOUNT"
                                                                listItems={[
                                                                  "Fast & Hassle-Free Process",
                                                                  "Competitive Interest Rates",
                                                                  "Guaranteed Investment Certificate for Visa",
                                                                  "Approved by IRCC Canada",
                                                                ]}
                                                                button1Text="Check Eligibility"
                                                                button2Text="Apply Now"
                                                                rightImageSrc="/refer-earn/banner-pic.png"
                                                                absoluteImageSrc="/refer-earn/gic.png"
                                                                absoluteImageWidth = {400}
                                                                absoluteImageHeight = {400}
                                                              />
                    <History
                        heading="What is "
                        highlight="GIC?"
                        description1="Your Path to Financial Security in Canada"  
                        description2="A GIC (Guaranteed Investment Certificate) is a financial instrument required by Canadian immigration authorities to prove sufficient funds for your studies. We help Indian students secure their GICs quickly and easily. Get expert advice, fast processing, and comprehensive support throughout the application process.Apply now and start your Canadian adventure."
                    />
                    <WhyUsGic />
                    <StepGic />
                    <GicWorking />
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="GIC (Canada)!" isLoading={isLoading} />
                    <FAQ topic='services/gic' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
