'use client'
import React, { useRef, useState } from 'react'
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
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';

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
            rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
             absoluteImageClassName="xl:w-[500px] xl:h-[350px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
            button2Text="Insured Now"
            rightImageSrc="/refer-earn/travel-insurance.png"
            absoluteImageSrc="/refer-earn/travel.png"
            absoluteImageWidth={500}
            absoluteImageHeight={500}
           onButton1Click={() => {
                                                internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                                                     }}
                                                     onButton2Click={() => setIsDialogOpen(true)}
                                                   />
                                               
                                                   <ClaimFormDialog
                                                     isShow={isDialogOpen}
                                                     onClose={handleFormClose}
                                                     prize="Travel Insurance"
                                                     onClickName="Travel Insurance"
                                                     leadBySource={
                                                       typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                                                     }
                                                   />
                                                   <div  ref={internationalSectionRef} className='mt-12'>
                               <Compare /></div>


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

