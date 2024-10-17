'use client'
import React, { useState } from 'react';
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';
import ScholarshipCard from './ScholarshipCard';
import SideAccordian from './SideAccordian';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();
    const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

    const handleFilterChange = (filter: string) => {
        setSelectedFilters((prevFilters) =>
          prevFilters.includes(filter)
            ? prevFilters.filter((f) => f !== filter) 
            : [...prevFilters, filter] 
        );
      };
    
      
      const handleFilterRemove = (filter: string) => {
        setSelectedFilters((prevFilters) => prevFilters.filter((f) => f !== filter));
      };

      const handleClearAllFilters = () => {
        setSelectedFilters([]); 
    };

    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: 'Scholarships', number: values.countryCode + values.number })
            .unwrap()
            .then(res => {
                console.log(res)
                toast.success('credit-card service apply successfully!', {
                    style: {
                        marginTop: '80px'
                    }
                }
                )
            })
            .catch(err => {
                toast.error(err?.data?.message, {
                    style: {
                        marginTop: '80px'
                    }
                })
            })
    }
    return (
        <div>
            <Nav>
                <div className='home-page'>
                    <Banner title={<>Scholarships</>}
                        description={<>Explore the scholarships based on your merits and needs.</>}
                        imageSrc="/services/scholarship.svg"
                    />
                    <div className='flex justify-center gap-10'>
                    <SideAccordian onFilterChange={handleFilterChange} onClearAll={handleClearAllFilters}  />
                    <ScholarshipCard selectedFilters={selectedFilters} onFilterRemove={handleFilterRemove}/>
                    </div>
                    
                    <FAQ />
                    <Services handleSubmitToggle={(values: FormValues) => handleSubmitToggle(values)} title="Scholarship" isLoading={isLoading} />
                </div>
                <Footer />
            </Nav>
        </div>
    )
}

export default page
