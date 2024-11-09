'use client'
import React, { useState } from 'react';
import Nav from '@/components/common/Nav';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../../../../components/services/common/Services';
import ScholarshipCard from '../../../../components/services/scholarship/ScholarshipCard';
import AboutScholarship from '@/components/services/scholarship/AboutScholarship';
import ScholarshipTable from '@/components/services/scholarship/ScholarshipTable';
import ScholarshipShowCard from '@/components/services/scholarship/ScholarshipShowCard';
import scholarshipData from '../../../../constants/scholarshipsData.json'
import { useParams } from 'next/navigation';
import NotFound from '@/app/not-found';


interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();
    const { scholarshipsId } = useParams()
    const scholarshipDetails = scholarshipData.find(ele => ele.title.split(' ').join('-').toLowerCase() === scholarshipsId.toLocaleString())

    if (!scholarshipDetails) {
        return <NotFound />;
    }

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: `Scholarships-${scholarshipsId}`, number: values.countryCode + values.number })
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
                    <div className='flex flex-col justify-center'>

                        <div className=" flex flex-col py-10 w-full justify-center" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                            <ScholarshipShowCard scholarships={scholarshipDetails} />
                        </div>
                        <AboutScholarship scholarships={scholarshipDetails} />
                        <ScholarshipTable scholarships={scholarshipDetails} />

                        <FAQ topic='services/scholarship' />
                        <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Scholarship" isLoading={isLoading} />
                    </div>
                </div>

                <Footer />
            </Nav>
        </div>
    )
}

export default page
