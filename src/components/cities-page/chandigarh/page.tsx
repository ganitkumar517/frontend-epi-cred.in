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
                "name": "Chandigarh Education Loan"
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
                        title="Education Loan in Chandigarh"
                        desc='Cover tuition, living, and travel costs with the right loan'
                        listItems={[
                            'Multiple Lenders, One Platform',
                            'Personalized Loan Counselling, Free of Cost',
                            'Get Expert Help from Start to Disbursement',
                        ]}
                        backgroundAlt='Iconic Image of chandigarh'
                        rightImageAlt='Top Chandigarh places - Statue of Maharaja Ranjit Singh, Open Hand Monument, and Building with prominent architecture '
                        button1Text="Check Real Cost of Living"
                        button2Text="Finance Your Study Abroad"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1757666800/chandigarh_uvzw93.png"
                        onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                        onButton2Click={() => window.location.href = "#form"}
                        showStudentLoan={true}
                        backgroundImageSrc="/cities/chandigarh-banner.jpg"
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
                            highlightedText="Chandigarh Prefer Education Loans?"
                            description="These days, even courses in India like B.Tech, MBBS, law, or MBA can cost anywhere from INR 5 lakhs to INR 25 lakhs or more. If you want to study abroad, it will easily cost you INR 30–50 lakhs depending on your university and country. Now add other costs like hostel or PG rent, food, travel, coaching, a decent phone or laptop, visa fees, and medical insurance. You get the idea. With all this, relying completely on family income or savings can be a huge stretch. This is why more and more students like you in Ahmedabad are turning to education loans."
                            imageSrc="/cities/chand-city.png"
                            imageAlt="University of chandigarh"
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
                            <CounsellingForm onClickName='chandigarh-page' />
                        </div>
                    </div>

                </div>
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;