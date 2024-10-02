'use client';

import { useRouter } from 'next/router';
import Nav from '../../components/common/Nav';
import About from '../../components/bank/About';
import Types from '../../components/bank/TypesEducationLoan';
import BankPage from '../../components/bank/BankPage';
import Expenses from '../../components/bank/Expenses';
import Eligibility from '../../components/bank/Eligibility';
import Footer from '../../components/common/Footer';
import TypesLoans from '../../components/bank/Typesloans';
import OrbitDocuments from '../../components/bank/OrbitDocuments';
import Benefits from '../../components/bank/Benefits';
import bankData from '../../components/bank/bankData';  

export default function BankDetailsPage(): JSX.Element {
  const router = useRouter();
  const { bankName } = router.query;

 
  const bankDetails = bankData[bankName as keyof typeof bankData];

  if (!bankDetails) {
    return <div>Bank not found.</div>; 
  }

  return (
    <div>
      <Nav>
        <BankPage name={bankDetails.name}  />
        <About description={bankDetails.about} />
        <Types />
        <TypesLoans />
        <Expenses  />
        <Eligibility  />
        <OrbitDocuments  />
        <Benefits bankName={bankDetails.name} benefits={bankDetails.benefits} />
        <Footer />
      </Nav>
    </div>
  );
}