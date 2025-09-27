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
import Intro from './Intro';
import FaqPage from './Faq';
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
                "name": "Lucknow Education Loan"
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
                        title="Education Loan in Lucknow"
                        desc='Cover tuition, living, and travel costs with the right loan'
                        listItems={[
                            'Multiple Lenders, One Platform',
                            'Personalized Loan Counselling, Free of Cost',
                            'Get Expert Help from Start to Disbursement',
                        ]}
                        backgroundAlt='Iconic Image of lucknow'
                        rightImageAlt='Top Lucknow places like Bara Imambara, Chota Imambara, and Rumi Darwaza'
                        button1Text="Check Real Cost of Living"
                        button2Text="Finance Your Study Abroad"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        rightImageSrc="/cities/lucknow.png"
                        onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                        onButton2Click={() => window.location.href = "#form"}
                        showStudentLoan={true}
                        backgroundImageSrc="/cities/lucknow-banner.jpg"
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
                            highlightedText="Lucknow Prefer Education Loans?"
                            description="If you live in areas like Gomti Nagar, Hazratganj, Aliganj, or Indira Nagar, you have probably heard people around you talk about education loans. It is very common now. Your classmates, your seniors, maybe even your cousins have taken one. The reason is simple: good education comes with a cost, whether you stay in India or go abroad. Even if you are planning to study in Lucknow itself, at places like IIM Lucknow or Amity or BBAU, you will still have expenses.  
You need money for college fees, books, transport, hostel, and more. Add in coaching fees or application charges, and it is no longer a small amount. An education loan helps cover these things, not just the tuition fee. Some loans also include money for travel, food, and even gadgets like a laptop, which is very useful for students today. The best part is that you do not need to limit yourself."
                            imageSrc="/cities/lucknow-city.png"
                            imageAlt="University of lucknow"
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
                            <CounsellingForm onClickName='lucknow-page' />
                        </div>
                    </div>

                </div>
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;