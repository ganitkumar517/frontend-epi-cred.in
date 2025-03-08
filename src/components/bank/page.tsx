'use client';

import Eligibility from './Eligibility';
import Benefits from './Benefits';
import { bankData } from './bankData';

import { useParams } from 'next/navigation';
import Nav from '../common/Nav';
import Bankpage from './BankPage';
import About from './About';
import Types from './TypesEducationLoan';
import Expenses from './Expenses';
import OrbitDocuments from './OrbitDocuments';
import Footer from '../common/Footer';
import LoanInterestCards from './LoanInterestCards';
import ComingSoon from '../common/ComingSoon';
import { useEffect, useState } from 'react';
import Loading from '@/app/bank/[name]/loading';
import Banner from '../common/Banner';

export default function Page(): JSX.Element {
    const { name } = useParams(); 
    const [isLoading, setIsLoading] = useState(true);

    
    const bankName = Array.isArray(name) ? name[0] : name;

    
    const bankDetails = bankData.find(
        ele => ele.title.split(' ').join('-').toLowerCase() === bankName?.toLowerCase()
    );

    useEffect(() => {
        setIsLoading(true);

        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, [bankName]);

    if (isLoading) {
        return <Loading />;
    }

    if (!bankDetails) {
        return <ComingSoon />;
    }

    return (
        <div>
            <Nav>
            <head>
                <title>{bankDetails.titleTag}</title>
                <meta
                    name="description"
                    content={bankDetails.descriptionTag}
                />
                <meta
                    property="og:title"
                    content={bankDetails.titleTag}
                />
                <meta property="og:image" content={bankDetails.Image}/>
                <meta
                    property="og:description"
                    content={bankDetails.descriptionTag}
                />
                <meta property="og:type" content="website" />
                <link rel="canonical" href={bankDetails.url} />
            </head>
                <Banner
                    description="See all the info about how you can get educational loan, benefits, eligibility, documents required and much more."
                    title={bankDetails.name}
                    imageSrc={bankDetails.Image}
                />
                <About data={bankDetails} />
                <Types data={bankDetails} />
                <LoanInterestCards />
                <Expenses />
                <Benefits bankName={bankDetails.name} benefits={bankDetails.benefits} />
                <Eligibility data={bankDetails} />
                <OrbitDocuments />
                <Footer />
            </Nav>
        </div>
    );
}
