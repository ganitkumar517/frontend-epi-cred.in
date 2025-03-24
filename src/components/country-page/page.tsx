'use client';

import { useEffect, useState } from 'react';
import Nav from '../common/Nav';
import Banner from '../common/Banner';
import About from './About';
import Reason from './Reason';
import Carousel from './Carousel';
import TypesEducationLoan from '../bank/TypesEducationLoan';
import Expenses from '../bank/Expenses';
import Eligibility from './Eligibility';
import OrbitDocuments from '../bank/OrbitDocuments';
import Footer from '../common/Footer';
import Loading from '@/app/bank/[name]/loading';

type CountryDetails = {
  title: string;
  name: string;
  Image: string;
  titleTag?: string;
  descriptionTag?: string;
  url?: string;
  // Add other fields as needed
};

export default function ClientCountryPage({ countryDetails }: { countryDetails: CountryDetails }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countryDetails.name]);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div>
      <Nav>
        <Banner
          description="See all the info about how you can get educational loan, benefits, eligibility, documents required and much more."
          title={countryDetails.name + ' Educational Loans'}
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
}