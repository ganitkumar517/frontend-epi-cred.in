'use client';
import React, { useState } from 'react';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import History from '@/components/services/common/History';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import { useRouter } from 'next/navigation';
import CitiesBanner from '@/components/common/CitiesBanner';
import BestBanks from './BestBanks';
import BestStudyAbroad from './BestStudyAbroad';
import Documents from './Documents';
import ExpenseCovered from './ExpenseCovered';
import TopThings from './TopThings';
import Reasons from './Reasons';
import HowToApply from '../faridabad/HowToApply';
import FaqPage from './Faq';
import Intro from './Intro';
import Description from '../ahmedabad/Description';
import CounsellingForm from '@/components/common/forms/counselling/CounsellingForm';
import AuthorName from '@/components/common/AuthorName';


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
                "name": "Surat Education Loan"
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
                        rightImageAlt='Top Surat Places like Dutch Garden and Cemetery, Surat Castle, River Tapi, and Modern Surat '
                        title="Education Loan in Surat"
                        desc='Cover tuition, living, and travel costs with the right loan'
                        listItems={[
                            'Multiple Lenders, One Platform',
                            'Personalized Loan Counselling, Free of Cost',
                            'Get Expert Help from Start to Disbursement',
                        ]}
                        backgroundAlt='Iconic Image of surat'
                        button1Text="Check Real Cost of Living"
                        button2Text="Finance Your Study Abroad"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        rightImageSrc="/cities/surat.png"
                        onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                        onButton2Click={() => window.location.href = "#form"}
                        showStudentLoan={true}
                        backgroundImageSrc="/cities/surat-banner.jpg"
                    />

                    <ClaimFormDialog
                        isShow={isDialogOpen}
                        onClose={handleFormClose}
                        prize="Abroad-education-loan"
                        onClickName="Abroad-education-loan"
                    />
                    <div className='flex flex-col gap-12 mt-12'>
                        <Intro />
                        <Description
                            title="Why Do Students in"
                            highlightedText="Surat Prefer Education Loans?"
                            description="If you are from areas like Vesu, Adajan, Piplod, or close to SVNIT, you have probably seen plenty of students like yourself considering or already taking education loans. It is not just a trend these days. It is rather a smart financial move. Education loans cover almost every part of your study journey. If you need to pay college fees, buy a new laptop, or even book flight tickets to the UK or Canada, your loan can take care of that. The most relaxing part is that you won’t need to ask your parents to sell gold or property. With the right loan, you can take full control of your education plans without any compromises. "
                            imageSrc="/cities/surat-city.png"
                            imageAlt="University of surat"
                        />
                        <BestBanks />
                        <BestStudyAbroad />
                        <Documents />
                        <ExpenseCovered />
                        <TopThings />
                        <Reasons />
                        <div className='flex flex-col justify-center items-center'>
                            <button
                                onClick={() => window.location.href = "#form"}
                                className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom"
                            >
                                Apply Now with Epicred
                            </button>
                        </div>
                        <HowToApply />
                        <FaqPage />
                        <AuthorName authorId='Abhishek-Rawat-1' />

                        <div className='py-12' id='form'>
                            <CounsellingForm onClickName='surat-page' />
                        </div>
                    </div>

                </div>
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;