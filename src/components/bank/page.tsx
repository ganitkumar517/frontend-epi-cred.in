'use client';

import Eligibility from './Eligibility';
import Benefits from './Benefits';
import { bankData } from './bankData';
import { useSearchParams } from 'next/navigation';
import Nav from '../common/Nav';
import Bankpage from './BankPage';
import About from './About';
import Types from './TypesEducationLoan';
// import TypesLoans from './Typesloans';
import Expenses from './Expenses';
import OrbitDocuments from './OrbitDocuments';
import Footer from '../common/Footer';
import NotFound from '@/app/not-found';
import LoanInterestCards from './LoanInterestCards';

export default function Page(): JSX.Element {
    const searchParam = useSearchParams();
    const bankName = searchParam.get('name');


    const bankDetails = bankData.find(ele => ele.title.split(' ').join('-').toLowerCase() === bankName?.toLocaleLowerCase());

    if (!bankDetails) {
        return <NotFound />;
    }

    return (
        <div>
            <Nav>
                <Bankpage name={bankDetails.name} image={bankDetails.Image} />
                <About data={bankDetails} />
                <Types data={bankDetails} />
                <LoanInterestCards />
                {/* <TypesLoans /> */}
                <Expenses />
                <Benefits bankName={bankDetails.name} benefits={bankDetails.benefits} />
                <Eligibility />
                <OrbitDocuments />
                <Footer />
            </Nav>
        </div>
    );
}