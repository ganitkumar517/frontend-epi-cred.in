'use client'
import React from 'react'
import Banner from '../../components/common/Banner';
import Nav from '@/components/common/Nav';
import InsuranceComparisonTable from './InsuranceComparisonTable';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import Compare from './Compare';
import toast from 'react-hot-toast';
import ToolBanner from '../common/ToolBanner';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    return (
        <div>
            <Nav>
                <div className='home-page'>
                <ToolBanner
            title="HEALTH INSURANCE COMPARE"
            listItems={[
              "Compare top insurance providers",
              "Affordable premium options",
              "Country-specific plans",
              "Quick online purchase",
            ]}
            button1Text="Compare Loans"
            rightImageSrc="/refer-earn/banner-pic.png"
            absoluteImageSrc="/refer-earn/future.png"
            absoluteImageWidth={400}
            absoluteImageHeight={400}
          />
                    <Compare />
                    <FAQ topic='services/health-insurance' />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page

