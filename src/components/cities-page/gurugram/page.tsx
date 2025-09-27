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
                "name": "Gurugram Education Loan"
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
                        title="Education Loan in Gurugram"
                        desc='Cover tuition, living, and travel costs with the right loan'
                        listItems={[
                            'Multiple Lenders, One Platform',
                            'Personalized Loan Counselling, Free of Cost',
                            'Get Expert Help from Start to Disbursement',
                        ]}
                        backgroundAlt='Iconic Image of gurugram'
                        button1Text="Check Real Cost of Living"
                        button2Text="Finance Your Study Abroad"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1758268845/gurugram_jbywir.webp"
                        onButton1Click={() => router.push('/education-loan-eligibility-checker')}
                        onButton2Click={() => window.location.href = "#form"}
                        showStudentLoan={true}
                        backgroundImageSrc="/cities/gurugram-banner.jpg"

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
                            highlightedText="Gurugram Prefer Education Loans?"
                            description="If you are from areas like DLF Phase 1 to 5, Sushant Lok, Sector 14, 22, 45, or near colleges like Amity University or KIIT World, you have probably seen plenty of students applying for education loans. It is not always because they do not have money. It is because they want to plan smart. These loans today cover beyond tuition fees. You can get funding for coaching classes, laptops, exam fees, visa charges, and even your accommodation and food expenses if you are heading abroad. Many students in Gurugram go for education loans to reduce the financial stress on their parents and be more self-reliant. Plus, there are many banks and NBFCs that offer up to 100% funding and flexible EMIs after graduation. So, taking a loan has become a smart and empowering move for most students here."
                            imageSrc="/cities/gurugram-city.png"
                            imageAlt="University of gurugram"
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
                            <CounsellingForm onClickName='gurugram-page' />
                        </div>
                    </div>

                </div>
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;