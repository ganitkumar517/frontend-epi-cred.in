'use client';
import React, { useState } from 'react';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import { useRouter } from 'next/navigation';
import CitiesBanner from '@/components/common/CitiesBanner';
// import BestBanks from './BestBanks';
// import BestStudyAbroad from './BestStudyAbroad';
// import Documents from './Documents';
// import ExpenseCovered from './ExpenseCovered';
// import TopThings from './TopThings';
// import Reasons from './Reasons';
// import HowToApply from '../faridabad/HowToApply';
// import FaqPage from './Faq';
// import Intro from './Intro';


const Page = () => {
    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const breadcrumbSchema = {
        "@context": "https://schema.org/",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "EpiCred",
                "item": "https://epicred.in/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Education Loan",
                "item": "https://epicred.in/education-loan"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Abroad Education Loan"
            }
        ]
    };


    const handleFormClose = () => {
        setIsDialogOpen(false);
    };




    return (
        <div>
            <Nav>
                <div className="home-page">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                    />
                    <CitiesBanner
                        title="Education Loan in Mumbai"
                        desc='Stay connected from day one abroad with hassle-free SIM solutions!'
                        listItems={[
                            'Ideal for Study Abroad Planning',
                            'Monthly and Annual Estimates',
                            'Location Specific Insights',
                        ]}
                        button1Text="Check Real Cost of Living"
                        button2Text="Finance Your Study Abroad"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        rightImageSrc="/refer-earn/banner-pic.png"
                        onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                        onButton2Click={() => null}
                        showStudentLoan={true}
                    />

                    <ClaimFormDialog
                        isShow={isDialogOpen}
                        onClose={handleFormClose}
                        prize="Abroad-education-loan"
                        onClickName="Abroad-education-loan"
                        leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
                    />
                    <div className='flex flex-col gap-12 mt-12'>
                        {/* <Intro />
                        <BestBanks />
                        <BestStudyAbroad />
                        <Documents />
                        <ExpenseCovered />
                        <TopThings />
                        <Reasons />
                        <HowToApply />
                        <FaqPage /> */}
                    </div>

                </div>
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;