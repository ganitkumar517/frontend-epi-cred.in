'use client'
import React from 'react'
import Banner from '../../components/common/Banner';
import Nav from '@/components/common/Nav';
import InsuranceComparisonTable from './InsuranceComparisonTable';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import Compare from './Compare';
import toast from 'react-hot-toast';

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
                    <Banner title={<>Health Insurance</>}
                        description={<>Cheap Insurance Solutions for Every Indian Student!</>}
                        imageSrc="/tools/health-insurance-tool.svg"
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

