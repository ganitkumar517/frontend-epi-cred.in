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
import ScholarshipShowCard from '@/components/services/scholarship/ScholarshipShowCard';
import scholarshipData from '../../../../constants/scholarshipsData.json'
import { useParams } from 'next/navigation';
import NotFound from '@/app/not-found';
import ScholarshipServiceForm from '@/components/common/forms/services/ScholarshipServiceForm';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

interface Scholarship {
    title: string;
    description: string;
    sourceCategory: string;
    deadline: string;
    country: string;
    courseLevel: string;
    specialRestrictions: string;
    TuitionFeesCoverage: string | number;
    TuitionFeesCurrencyCode: string;
    convertedAmount?: number | null;
    metaTitle?: string;
    metaDescription?: string;
    metaOgTitle?: string;
    metaOgImage?: string;
    metaOgDescription?: string;
    metaCanonical?: string;
}

const page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();
    const { scholarshipsId } = useParams();
    const normalize = (str: string) =>
        str
            .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035]/g, "'") // replace fancy apostrophes with '
            .replace(/&/g, 'and')
            .split(' ')
            .join('-')
            .toLowerCase();

    const scholarshipDetails = scholarshipData.find((ele: Scholarship) =>
        normalize(ele.title) === normalize(scholarshipsId as string)
    );

    if (!scholarshipDetails) {
        return <NotFound />;
    }

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: `Scholarships-${scholarshipsId}`, number: values.countryCode + values.number })
            .unwrap()
            .then(res => {
                toast.success('credit-card service apply successfully!', {
                    style: {
                        marginTop: '80px'
                    }
                });
            })
            .catch(err => {
                toast.error(err?.data?.message, {
                    style: {
                        marginTop: '80px'
                    }
                });
            });
    }

    return (
        <div>
            <head>
                <title>{scholarshipDetails.metaTitle}</title>
                <meta
                    name="description"
                    content={scholarshipDetails.metaDescription}
                />
                <meta
                    property="og:title"
                    content={scholarshipDetails.metaOgTitle}
                />
                <meta property="og:image" content={scholarshipDetails.metaOgImage} />
                <meta
                    property="og:description"
                    content={scholarshipDetails.metaOgDescription}
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={scholarshipDetails.metaCanonical} />
            </head>
            <Nav>
                <div className='home-page'>
                    <div className='flex flex-col justify-center'>
                        <div className=" flex flex-col py-10 w-full justify-center" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
                            <ScholarshipShowCard scholarships={scholarshipDetails} />
                        </div>
                        <AboutScholarship scholarships={scholarshipDetails} />
                        {/* <FAQ topic='services/scholarship' /> */}
                        <div id='form' className='pt-12'>
                            <ScholarshipServiceForm onClickName='apply now button' countryName='' />
                        </div>
                        {/* <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Scholarship" isLoading={isLoading} /> */}
                    </div>
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
