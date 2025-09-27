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
                "name": "Delhi Education Loan"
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
                        title="Education Loan in Delhi"
                        desc='Cover tuition, living, and travel costs with the right loan'
                        listItems={[
                            'Multiple Lenders, One Platform',
                            'Personalized Loan Counselling, Free of Cost',
                            'Get Expert Help from Start to Disbursement',
                        ]}
                        backgroundAlt='Iconic Image of delhi'
                        rightImageAlt={`Top Delhi places - India Gate, Humayun's Tomb, Red For, and Safdarjung Tomb `}
                        button1Text="Check Real Cost of Living"
                        button2Text="Finance Your Study Abroad"
                        rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1757666353/delhi-desc_ekcqbv.png"
                        onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                        onButton2Click={() => window.location.href = "#form"}
                        showStudentLoan={true}
                        backgroundImageSrc="/cities/delhi-banner.jpg"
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
                            highlightedText="Delhi Prefer Education Loans?"
                            description="A huge number of students in Delhi, whether from central areas or outer regions like Mundka, Saket, or Malviya Nagar target top universities in India or abroad. Many of these universities have a high fee, and with that, other expenses also play a big role. All these expenses make a huge sum that most of the students are not able to afford. This is the reason that they are looking for education loans. These loans help them study at their desired university so that they can reach their long-term goals. When students have sufficient funds, they focus more on studies as they do not put pressure on the family's finances."
                            imageSrc="/cities/delhi-city.png"
                            imageAlt="University of delhi"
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
                            <CounsellingForm onClickName='delhi-page' />
                        </div>
                    </div>

                </div>
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;