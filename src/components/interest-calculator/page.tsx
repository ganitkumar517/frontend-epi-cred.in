'use client';

import React, { useRef, useState } from 'react'
import Nav from '@/components/common/Nav';
import SliderForms from '../../components/emi-calculator/SliderForms';
import Footer from '@/components/common/Footer';
import Results from '../../components/emi-calculator/Results';
import ToolBanner from '@/components/common/ToolBanner';
import FaqPage from './Faq';
import OurServices from '../common/OurServices';
import OurTools from '../common/OurTools';
import TabsCard from '../common/TabsCard';
import InterestCal from './InterestCal';
import Reason from './Reason';
import WhyUse from './WhyUse';
import Types from './Types';
import HowToApply from './HowToApply';
import HowToCalculate from './HowToCalculate';
import Factors from './Factors';
import Tips from './Tips';


const Page = () => {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    const [emiResult, setEmiResult] = useState<{
        emi: number;
        totalInterest: number;
        totalPayment: number;
        loanTenure: number;
    } | null>(null);

    const breadcrumbSchema = {
        "@context": "https://schema.org/",

        "@type": "BreadcrumbList",

        "itemListElement": [{

            "@type": "ListItem",

            "position": 1,

            "name": "EpiCred",

            "item": "https://epicred.in/"

        }, {

            "@type": "ListItem",

            "position": 2,

            "name": "Education Loan",

            "item": "https://epicred.in/education-loan"

        }, {

            "@type": "ListItem",

            "position": 3,

            "name": "Education Loan Interest Calculator"

        }]
    }

    const tabItems = [
        { label: 'Interest Calculator and how it works', content: <InterestCal /> },
        { label: 'Why is the interest calculator is a better choice ', content: <Reason /> },
        { label: 'Why use an Interest Calculator', content: <WhyUse /> },
        { label: 'What type of interest can you calculate', content: <Types /> },
        { label: 'How does it work?', content: <HowToApply /> },
        { label: 'Total interest in the EpiCred Interest Calculator', content: <HowToCalculate /> },
        { label: 'Factors affecting the calculated interest', content: <Factors /> },
        { label: 'Tips to Manage Your Education Interest Effectively ', content: <Tips /> },
    ];


    return (
        <div>
            <Nav>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                />
                <div className='home-page'>
                    <ToolBanner
                        title="Interest Calculator"
                        listItems={[
                            "Affordable Data Plans",
                            "Active Before You Fly",
                            "No Hidden Roaming Charges",
                            "24x7 Support Available",
                        ]}
                        button1Text="Calculate Interest"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        absoluteImageClassName="xl:w-[480px] xl:h-[300px] lg:w-[280px] lg:h-[280px] w-[150px] h-[130px] "
                        rightImageSrc="/refer-earn/banner-pic.png"
                        absoluteImageSrc="/refer-earn/emi.png"
                        absoluteImageWidth={480}
                        absoluteImageHeight={480}
                        onButton1Click={() => {
                            internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        showStudentLoan={true}
                    />
                    <div ref={internationalSectionRef} className="flex lg:flex-row flex-col lg:justify-between lg:mx-20   gap-4 items-start pt-10  ">
                        <SliderForms setEmiResult={setEmiResult} />


                        {emiResult && <Results type="interest" emiResult={emiResult} />}
                    </div>
                    <div className='lg:px-20 md:px-10 px-4 mt-12'>
                        <TabsCard tabs={tabItems} />
                    </div>

                    <OurTools />
                    <OurServices />
                    <FaqPage />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default Page
