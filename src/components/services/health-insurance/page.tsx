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
        applyService({ ...values, service: 'health-insurance', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {
                console.log(res)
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
                    <Banner title={<>Health Insurance</>}
                        description={<>Cheap Insurance Solutions for Every Indian Student!</>}
                        imageSrc="/services/insurance.svg"
                    />
                    <Compare />
                    <InsuranceComparisonTable />

                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Health Insurance!" isLoading={isLoading} />
                    <Review />
                    <FAQ />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page

