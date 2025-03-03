'use client';

import React, { useEffect, useState } from 'react';
import Nav from '../common/Nav';
import Countrypage from './CountryPage';
import About from './About';
import Reason from './Reason';
import Carousel from './Carousel';
import Expenses from '../bank/Expenses';
import OrbitDocuments from '../bank/OrbitDocuments';
import Footer from '../common/Footer';
import Eligibility from './Eligibility';
import TypesEducationLoan from '../bank/TypesEducationLoan';
import { countryData } from './countryData';
import ComingSoon from '../common/ComingSoon';
import Loading from '@/app/bank/[name]/loading';
import Banner from '../common/Banner';
import { useParams } from 'next/navigation';

const Page = () => {
    const { name } = useParams(); // Use useParams instead of useSearchParams
    const [isLoading, setIsLoading] = useState(true);

    // Ensure name is a string
    const countryName = Array.isArray(name) ? name[0] : name;

    // Find country details
    const countryDetails = countryData.find(
        ele => ele.title.split(' ').join('-').toLowerCase() === countryName?.toLowerCase()
    );

    useEffect(() => {
        setIsLoading(true);

        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countryName]);

    if (isLoading) {
        return <Loading />;
    }

    if (!countryDetails) {
        return <ComingSoon />;
    }

    return (
        <div>
            <Nav>
            <head>
                <title>{countryDetails.titleTag}</title>
                <meta
                    name="description"
                    content={countryDetails.descriptionTag}
                />
                <meta
                    property="og:title"
                    content={countryDetails.titleTag}
                />
                <meta property="og:image" content={countryDetails.Image}/>
                <meta
                    property="og:description"
                    content={countryDetails.descriptionTag}
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={countryDetails.url} />
            </head>
                <Banner
                    description="See all the info about how you can get educational loan, benefits, eligibility, documents required and much more."
                    title={countryDetails.name + " Educational Loans"}
                    imageSrc={countryDetails.Image}
                />
                <About data={countryDetails} />
                <Reason data={countryDetails} />
                <Carousel />
                <TypesEducationLoan data={countryDetails} />
                <Expenses />
                <Eligibility name={countryDetails.name} />
                <OrbitDocuments />
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;
