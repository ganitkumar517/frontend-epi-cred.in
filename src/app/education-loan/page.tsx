'use client'
import React from 'react';
import { Helmet } from 'react-helmet-async'; // Updated import
import TrendingPage from '../../components/trending-page/page';
import { HelmetProvider } from 'react-helmet-async';
export default function Page() {
    return (
        <HelmetProvider>
            <div>
                <Helmet>
                    <title>Education Loan Made Easy | Compare & Save with EpiCred</title>
                    <meta
                        name="description"
                        content="Looking for the best education loan? Compare 15+ lenders, secure loans up to ₹1.5 Cr, and save up to ₹10L. Fast approvals, no hidden charges. Check now!"
                    />
                    <meta
                        name="keywords"
                        content="education loan, compare education loans, secure loans, fast approvals, EpiCred"
                    />
                    <meta
                        property="og:title"
                        content="Education Loan Made Easy | Compare & Save with EpiCred"
                    />
                    <meta
                        property="og:description"
                        content="Looking for the best education loan? Compare 15+ lenders, secure loans up to ₹1.5 Cr, and save up to ₹10L. Fast approvals, no hidden charges. Check now!"
                    />
                    <meta property="og:type" content="website" />
                    <link rel="canonical" href="https://epicred.in/education-loan" />
                </Helmet>
                <TrendingPage />
            </div>
        </HelmetProvider >
    );
}