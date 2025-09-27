'use client'
import React, { useRef, useState } from 'react'
import ListingData from '../common/ListingData'
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import ServiceBanner from '@/components/common/ServiceBanner';
import ContainerTabs from '../common/ContainerTabs';
import Introduction from './Introduction';
import FaqPage from './Faq';
import Types from './Types';
import GovernmentScholarship from './GovernmentScholarship';
import NonGovtScholarship from './NonGovtScholarship';
import UniversitySpecificScholarship from './UniversitySpecificScholarship';
import Tips from './Tips';
import Nav from '@/components/common/Nav';
import Footer from '@/components/common/Footer';
import CTAButton from '../common/CTAButton';
import SomeOthers from './SomeOthers';
import ScholarshipServiceForm from '@/components/common/forms/services/ScholarshipServiceForm';
import AuthorName from '@/components/common/AuthorName';

const tabItems = [
    { label: 'Introduction', content: <Introduction /> },
    { label: 'Types of Scholarships Available in the UK', content: <Types /> },
    { label: 'Government Scholarships', content: <GovernmentScholarship /> },
    { label: 'Non-Government Scholarships', content: <NonGovtScholarship /> },
    { label: 'University Specific Scholarships', content: <UniversitySpecificScholarship /> },
    { label: 'Some Other UK Scholarships For Indian Students', content: <SomeOthers /> },
    { label: 'Tips to Increase Your Chances to Get a Scholarship in France', content: <Tips /> },
];

export default function page() {
    const scholarshipSectionRef = useRef<HTMLDivElement>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org/",
        "@type": "BreadcrumbList",
        "itemListElement": [{
            "@type": "ListItem",
            "position": 1,
            "name": "Epicred - Fund your Education Dream",
            "item": "https://epicred.in/"
        }, {
            "@type": "ListItem",
            "position": 2,
            "name": "Find Scholarships for Fund your Education Dream",
            "item": "https://epicred.in/scholarships"
        }, {
            "@type": "ListItem",
            "position": 3,
            "name": "UK SCHOLARSHIPS"
        }]
    }


    return (
        <Nav>
            <div>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                />
                <ServiceBanner
                    title="UK SCHOLARSHIPS"
                    listItems={[
                        'Find Scholarships for Your Course & Country',
                        'Apply with Expert Guidance',
                        'Get Funding for Tuition & Living Costs',
                        'Scholarships with No Repayment Option',
                    ]}
                    button1Text="Explore Scholarships"
                    button2Text="Finance for Abroad Studies"
                    rightImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756721137/scholarship-banner_wrfm45.png"
                    rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                    absoluteImageClassName="xl:w-[500px] xl:h-[300px] lg:w-[400px] lg:h-[200px] w-[200px] h-[150px] "
                    absoluteImageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756721114/scholarship_zshuep.png"
                    absoluteImageWidth={500}
                    absoluteImageHeight={500}
                    onButton1Click={() => {
                        // Try to scroll to the filter section first, fallback to scholarshipSectionRef if not found
                        const filterDiv = document.getElementById('filter');
                        if (filterDiv) {
                            const y = filterDiv.getBoundingClientRect().top + window.pageYOffset - 80;
                            window.scrollTo({ top: y, behavior: 'smooth' });
                        } else if (scholarshipSectionRef.current) {
                            const y = scholarshipSectionRef.current.getBoundingClientRect().top + window.pageYOffset - 80;
                            window.scrollTo({ top: y, behavior: 'smooth' });
                        }
                    }}
                    onButton2Click={() => null}
                />

                {/* <ClaimFormDialog
                    isShow={isDialogOpen}
                    onClose={handleFormClose}
                    prize="Scholarship"
                    onClickName="Scholarship"
                    leadBySource={
                        typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                    }
                /> */}
                <ContainerTabs tabs={tabItems} height={230} />
                <ListingData selectedCountry={"UK"} />
                <div id='form' className='pt-12'>
                    <ScholarshipServiceForm onClickName='apply now button' countryName='UK' />
                </div>
                <FaqPage />
                <AuthorName authorId='Simran-Jakhar-4' />

                <div className="px-4 md:px-8 lg:px-20">
                    <CTAButton description='Secure the Remaining Funds for Your Ireland Education' buttonText='Apply Now' onClick={() => window.location.href = "#form"} />
                </div>
            </div>
            <Footer />
        </Nav>
    )
}
