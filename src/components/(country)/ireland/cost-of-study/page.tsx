'use client'
import React, { useState } from 'react'
import CostOfStudyBanner from '../../common/CostOfStudyBanner'
import Nav from '@/components/common/Nav'
import WhyStudy from './WhyStudy'
import Overview from './Overview'
import TuitionFee from './TuitionFee'
import Scholarships from './Scholarships'
import PartTime from './PartTime'
import Tax from './Tax'
import FaqPage from './Faq'
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton'
import Footer from '@/components/common/Footer'
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog'
import CostOfStudyForm from '@/components/common/forms/tools/CostOfStudyForm'
import AuthorName from '@/components/common/AuthorName'

export default function page() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    const getPrizeFromUrl = () => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname; // e.g., "/forex-card"
            const segments = path.split('/').filter(segment => segment); // Split and remove empty segments
            return segments[segments.length - 1] || 'fallback-prize'; // Return last segment or fallback
        }
        return 'fallback-prize'; // Fallback for server-side rendering
    };
    return (
        <Nav>
            <CostOfStudyBanner
                textColor="#029E3B"
                title="Cost of Study in Ireland"
                description='Find out how much your study abroad plan will really cost'
                descriptionColor="#000"
                logoSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/v1756295258/ireland_hioblo.webp"
                logoAlt="ireland-flag"
                interestRate="Starting from 9.45%"
                serviceCharge="Free of cost"
                marginMoney="7%"
            />
            <WhyStudy />
            <Overview />
            <TuitionFee />
            <Scholarships />
            <PartTime />
            <Tax />
            <div className='pt-12' id='form'>
                <CostOfStudyForm onClickName='apply now button' countryName='Ireland' />
            </div>
            <FaqPage />
            <AuthorName authorId='Abhishek-Rawat-1' />

            <div className="px-4 md:px-8 lg:px-20 ">
                <CTAButton description='Worried About Managing the Cost of Studying in Ireland? Explore Education Loan Options Now' buttonText='Talk To Our Expert' onClick={() => window.location.href = "#form"} />
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={getPrizeFromUrl()}
                onClickName="cost-of-study-ireland"
            />
            <Footer />
        </Nav>
    )
}
