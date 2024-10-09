'use client'
import React from 'react'
import Nav from '../common/Nav'
import Countrypage from './CountryPage'
import About from './About'
import Reason from './Reason'
import Carousel from './Carousel'
import Expenses from '../bank/Expenses'
import OrbitDocuments from '../bank/OrbitDocuments'
import Footer from '../common/Footer'
import Eligibility from './Eligibility'
import TypesEducationLoan from '../bank/TypesEducationLoan'
import { countryData } from './countryData'
import { useSearchParams } from 'next/navigation'
import NotFound from '@/app/not-found'

const Page = () => {
    const searchParam = useSearchParams();
    const countryName = searchParam.get('name');


    const countryDetails = countryData.find(ele => ele.title.split(' ').join('-').toLowerCase() === countryName?.toLocaleLowerCase());

    if (!countryDetails) {
        return <NotFound />;
    }

    return (
        <div>
            <Nav>
                <Countrypage name={countryDetails.name} image={countryDetails.Image} />
                <About data={countryDetails} />
                <Reason data={countryDetails} />
                <Carousel />
                {/* <TypesEducationLoan data={countryData[0]} /> */}
                <Expenses />
                <Eligibility />
                <OrbitDocuments />
                <Footer />
            </Nav>
        </div>
    )
}

export default Page
