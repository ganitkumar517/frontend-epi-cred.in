'use client'
import React, { useRef } from 'react'
import Banner from '../../components/common/Banner';
import Nav from '@/components/common/Nav';
import InsuranceComparisonTable from './InsuranceComparisonTable';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import Compare from './Compare';
import toast from 'react-hot-toast';
import ToolBanner from '../common/ToolBanner';
import AuthorName from '../common/AuthorName';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    const internationalSectionRef = useRef<HTMLDivElement>(null);
    return (
        <div>
            <Nav>
                <div className='home-page'>
                    <ToolBanner
                        title="Health Insurance Compare"
                        listItems={[
                            "Compare top insurance providers",
                            "Affordable premium options",
                            "Country-specific plans",
                            "Quick online purchase",
                        ]}
                        button1Text="Compare plans"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        absoluteImageClassName="xl:w-[400px] xl:h-[300px] lg:w-[220px] lg:h-[220px] w-[120px] h-[120px] "
                        rightImageSrc="/refer-earn/banner-pic.png"
                        absoluteImageSrc="/refer-earn/future.png"
                        absoluteImageWidth={400}
                        absoluteImageHeight={400}
                        onButton1Click={() => {
                            internationalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    />
                    <div ref={internationalSectionRef}>

                        <Compare />
                    </div>
                    <FAQ topic='services/health-insurance' />
                    <AuthorName authorId='Abhishek-Rawat-1' />

                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page

