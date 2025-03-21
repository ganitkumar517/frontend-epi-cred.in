'use client';

import { useEffect, useState } from 'react';
import Nav from '../common/Nav';
import Banner from '../common/Banner';
import About from './About';
import Types from './TypesEducationLoan';
import LoanInterestCards from './LoanInterestCards';
import Expenses from './Expenses';
import Benefits from './Benefits';
import Eligibility from './Eligibility';
import OrbitDocuments from './OrbitDocuments';
import Footer from '../common/Footer';
import Loading from '@/app/bank/[name]/loading';

type BankDetails = {
  title: string;
  name: string;
  Image: string;
  benefits: any; // Replace with proper type
  // Add other fields as needed
};

export default function ClientBankPage({ bankDetails }: { bankDetails: BankDetails }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [bankDetails.name]);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div>
      <Nav>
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