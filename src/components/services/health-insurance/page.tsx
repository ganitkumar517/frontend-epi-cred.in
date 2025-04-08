'use client'
import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import InsuranceComparisonTable from './InsuranceComparisonTable';
import Services from '../common/Services';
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
        applyService({ ...values, service: 'health-insurance', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {

                toast.success('Health Insurance service apply successfully!', {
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
            title="HEALTH INSURANCE"
            listItems={[
              "Comprehensive Medical Coverage Abroad",
              "Covers Emergency Hospitalization",
              "Meets University Health Requirements",
              "Cashless Treatment Facilities",
            ]}
            button1Text="Check Eligibility"
            button2Text="Apply Now"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/health.png"
            absoluteImageWidth={500}
            absoluteImageHeight={500}
          />
                    <Compare />


                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Health Insurance!" isLoading={isLoading} />
                    <FAQ topic='services/health-insurance' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page

