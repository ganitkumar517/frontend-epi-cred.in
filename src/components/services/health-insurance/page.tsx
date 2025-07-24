'use client'
import React, { useRef, useState } from 'react'
import Nav from '@/components/common/Nav';
import History from '../common/History';
import Services from '../common/Services';
import Footer from '@/components/common/Footer';
import Compare from './Compare';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import ServiceBanner from '@/components/common/ServiceBanner';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import CountriesHealth from './CountriesHealth';
import StudentsNeed from './StudentsNeed';
import FaqPage from './Faq';
import HealthInsureChoose from './HealthInsureChoose';
import HealthService from './HealthService';
import ExpenseInsurance from './ExpenseInsurance';
import HealthInsuranceServiceForm from '@/components/common/forms/services/HealthInsuranceServiceForm';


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
                        title="Medical Insurance for Indian Students Studying Abroad"
                        listItems={[
                            "Comprehensive Medical Coverage Abroad",
                            "Covers Emergency Hospitalization",
                            "Meets University Health Requirements",
                            "Cashless Treatment Facilities",
                        ]}
                        button1Text="Check Plans"
                        button2Text="Insured Now"
                        rightImageSrc="/refer-earn/heath-insure.png"
                        absoluteImageSrc="/refer-earn/health.png"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        absoluteImageClassName="xl:w-[500px] xl:h-[400px] lg:w-[400px] lg:h-[300px] w-[200px] h-[150px] "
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
                        prize="Health Insurance"
                        onClickName="Health Insurance"
                        leadBySource={
                            typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                        }
                    />
                    <div ref={internationalSectionRef} className='mt-12'>
                        <Compare /></div>
                    <CountriesHealth />
                    <History
                        heading="What Is A  Health Insurance Plan  "
                        highlight="For International Students?"
                        description1=" "
                        description2="A comprehensive health insurance plan is the first step towards safeguarding your well-being in a foreign country. It provides financial protection against unexpected medical costs when students are studying abroad. Think of it like a membership where you pay a premium fee (a fixed amount) to the lender and they provide you with a financial safety net  "
                    />
                    <StudentsNeed />
                    <ExpenseInsurance />
                    <HealthInsureChoose />

                    <HealthService />
                    <div className='mt-16'>
                        <HealthInsuranceServiceForm onClickName='apply now button' />
                    </div>
                    <FaqPage />
                    {/* <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Health Insurance!" isLoading={isLoading} /> */}
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page

