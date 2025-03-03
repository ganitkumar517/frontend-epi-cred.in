
import Documents from '@/components/check-loan-eligibility/Documents'
import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import React from 'react'
import Banner from './Banner'
import Description from './Description'

const page = () => {
    return (
        <div>
            <head>
                <title>Check Your Education Loan Eligibility Instantly - EpiCred</title>
                <meta name="description" content="Check your education loan eligibility instantly with EpiCred. Get personalized loan options from top lenders and start funding your education today!" />
                <meta name="keywords" content="education loan eligibility, personalized loan options, education funding, EpiCred" />
                <meta property="og:title" content="Check Your Education Loan Eligibility Instantly - EpiCred" />
                <meta property="og:description" content="Check your education loan eligibility instantly with EpiCred. Get personalized loan options from top lenders and start funding your education today!" />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://epicred.in/education-loan-eligibility-checker" />
            </head>
            <Nav>
                <Banner />
                <div className='flex flex-col justify-center items-center'>
                    <Documents />
                    <Description />
                </div>
                <Footer />
            </Nav>

        </div>
    )
}

export default page
