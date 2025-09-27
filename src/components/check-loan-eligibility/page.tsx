'use client'


import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React, { useRef } from 'react'
import Banner from './Banner'
import Description from './Description'
import ToolBanner from '../common/ToolBanner'
import TabsCard from '../common/TabsCard'
import OurTools from '../common/OurTools'
import OurServices from '../common/OurServices'
import FaqPage from './Faq'
import OurPartners from './OurPartners'
import LoanDocuments from './LoanDocuments'
import OtherFactors from './OtherFactors'
import Factors from './Factors'
import WhyChoose from './WhyChoose'
import KeyFeatures from './KeyFeatures'
import HowToApply from './HowToApply'
import AuthorName from '../common/AuthorName'

const page = () => {
    const internationalSectionRef = useRef<HTMLDivElement>(null);

    const tabItems = [
        { label: 'Key Features', content: <KeyFeatures /> },
        { label: 'How the Tool Works', content: <HowToApply /> },
        { label: 'Why Choose EpiCred', content: <WhyChoose /> },
        { label: 'Eligibility Factors', content: <Factors /> },
        { label: 'Other Factors', content: <OtherFactors /> },
        { label: 'Required Documents', content: <LoanDocuments /> },
        { label: 'Partner Criteria', content: <OurPartners /> },
    ];

    return (
        <div>
            <Nav>
                <ToolBanner
                    title="Loan Eligibility Checker"
                    listItems={[
                        "Instant eligibility result",
                        "No credit score impact",
                        "Personalized loan suggestions",
                        "Saves time and effort",
                    ]}
                    button1Text="Compare plans"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                    absoluteImageClassName="xl:w-[320px] xl:h-[320px] lg:w-[200px] lg:h-[200px] w-[100px] h-[100px] "
                    rightImageSrc="/refer-earn/banner-pic.png"
                    absoluteImageSrc="/refer-earn/eligibility.png"
                    absoluteImageWidth={320}
                    absoluteImageHeight={320}
                    onButton1Click={() => {
                        internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    showStudentLoan={true}
                />
                <div ref={internationalSectionRef} className='flex flex-col justify-center items-center'>
                    <Documents />
                </div>
                <div id="tabs" className='lg:px-20 md:px-10 px-4 mt-12'>
                    <TabsCard tabs={tabItems} />
                </div>

                <OurTools />
                <OurServices />
                <FaqPage />
                <AuthorName authorId='Simran-Jakhar-4' />

                <Footer />
                <style>{`
                #tabs .MuiTabs-indicator {
                    background-color: #1976d2;
                }
            `}</style>
            </Nav>

        </div>
    )
}

export default page
