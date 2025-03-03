'use client'
import React from 'react';
import { Helmet } from 'react-helmet-async'; // Updated import
import TrendingPage from '../../components/trending-page/page';
import { HelmetProvider } from 'react-helmet-async';
export default function Page() {
    return (
        <HelmetProvider>
            <div>
                <head>
                    <title>Eduction Loans – Secure the Best Study Loan for India & Abroad</title>
                    <meta
                        name="description"
                        content="Find the best Education loan options with EpiCred. Compare interest rates, repayment plans, and eligibility criteria to finance your studies in India or abroad easily."
                    />
                    <meta
                        name="keywords"
                        content="education loan, compare education loans, secure loans, fast approvals, EpiCred"
                    />
                    <meta
                        property="og:title"
                        content="Eduction Loans – Secure the Best Study Loan for India & Abroad"
                    />
                     <meta property="og:image" content="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg"/>
                    <meta
                        property="og:description"
                        content="Find the best Education loan options with EpiCred. Compare interest rates, repayment plans, and eligibility criteria to finance your studies in India or abroad easily."
                    />
                    <meta property="og:type" content="website" />
                    <link rel="canonical" href="https://epicred.in/education-loan" />
                    </head>
                <TrendingPage />
            </div>
        </HelmetProvider >
    );
}