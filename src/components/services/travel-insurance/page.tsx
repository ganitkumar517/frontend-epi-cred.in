'use client'
import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import InsuranceComparisonTable from './InsuranceComparisonTable';
import Services from '../common/Services';
import Review from '../common/Review';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import Compare from './Compare';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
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
        applyService({ ...values, service: 'travel-insurance', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('Travel Insurance service apply successfully!', {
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
            title="TRAVEL INSURANCE"
            listItems={[
              "Coverage for Trip Delays & Cancellations",
              "Lost Baggage & Passport Assistance",
              "Emergency Medical Support Abroad",
              "Affordable Premiums with Maximum Benefits",
            ]}
            button1Text="Check Plans"
            button2Text="Insured Now"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/travel.png"
            absoluteImageWidth={500}
            absoluteImageHeight={500}
          />
                    <Compare />


                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Travel Insurance!" isLoading={isLoading} />
                    <Review />
                    <FAQ topic='services/travel-insurance' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page

