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
                    <Banner title={<>Travel Insurance</>}
                        description={<>Cheap Travel Insurance Solutions for Every Indian Student!</>}
                        imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/v1/services/aiazajsnxifhagqeipbc"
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

