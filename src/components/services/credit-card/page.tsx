'use client'
import React from 'react'
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import History from '../common/History';
import CreditCardNeed from './CreditCardNeed';
import CreditChoose from './CreditChoose';
import Benefits from './Benefits';
import FAQ from '@/components/home/FAQ';
import GetStarted from './GetStarted';
import Services from '../common/Services';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: 'credit-card', number: values.countryCode + values.number })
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
                    <Banner title={<>Credit Card USA</>}
                        description={<>Understanding Credit Cards in the USA: Your Financial Powerhouse</>}
                        imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/v1/services/ry9sjinamhtse4meez5g"
                    />
                    <History
                        heading="Indian Credit History to U.S."
                        highlight="Credit Card"
                        description1="Seamlessly Transition Your Credit Profile Across Borders"  
                        description2="When you move to the U.S., you need a credit card to do many important things like renting a house, buying a car, getting a phone plan, or even getting a job. EpiCred, in partnership with Zolve, helps you use your Indian credit history to get a U.S. credit card with just few simple steps.Get a head start on your financial journey and build a strong U.S. credit score right from the beginning."
                    />
                    <CreditCardNeed />
                    <CreditChoose />
                    <Benefits />
                    <GetStarted />
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Credit Card!" isLoading={isLoading} />
                   
                    <FAQ topic='services/credit-card' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
