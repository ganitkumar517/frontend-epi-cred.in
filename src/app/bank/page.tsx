'use client';
import React, { useState } from 'react';
import Nav from '../../components/common/Nav';
import About from '../../components/bank/About';
import Types from '../../components/bank/TypesEducationLoan';
import BankPage from '../../components/bank/BankPage';
import Expenses from '../../components/bank/Expenses';
import Eligibility from '../../components/bank/Eligibility';
import Footer from '../../components/common/Footer';
import TypesLoans from '../../components/bank/Typesloans';
import OrbitDocuments from '../../components/bank/OrbitDocuments';
import Carousel from '../../components/country-page/Carousel';
import Benefits from '../../components/bank/Benefits';



export default function Page(): JSX.Element {

  return (
    <div>
      <Nav>
        {/* <BankPage />
        
        <About />
        <Types />
        <TypesLoans />
        <Expenses />
        <Eligibility />
        <OrbitDocuments />
        <Benefits /> */}
        <Footer />
      </Nav>
    </div>
  );
}
