'use client';
import React, { useEffect, useState } from 'react';
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';
import ScholarshipCard from './ScholarshipCard';
import SideAccordian from './SideAccordian';
import scholarshipData from '../../../constants/scholarshipsData.json';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const Page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();
    const [selectedFiltersQuery, setSelectedFiltersQuery] = useState<{ [key: string]: string[] }>({});
    const [filteredScholarships, setFilteredScholarships] = useState(scholarshipData);
    const [isLoadingScholarships, setIsLoadingScholarships] = useState(false); // New state for loading


    const handleFilterChange = (title: string, filter: string) => {
        setSelectedFiltersQuery((prevQuery) => {
            const existingFilters = prevQuery[title] || [];
            const updatedFilters = existingFilters.includes(filter)
                ? existingFilters.filter((f) => f !== filter)
                : [...existingFilters, filter];

            return {
                ...prevQuery,
                [title]: updatedFilters,
            };
        });
    };

    const handleFilterRemove = (title: string, filter: string) => {
        setSelectedFiltersQuery((prevFilters) => {
            const updatedFilters = { ...prevFilters };

            const existingFilters = updatedFilters[title] || [];

            const newFilters = existingFilters.filter((f) => f !== filter);

            if (newFilters.length === 0) {
                delete updatedFilters[title];
            } else {
                updatedFilters[title] = newFilters;
            }

            return updatedFilters;
        });
    };


    const handleClearAllFilters = () => {
        setSelectedFiltersQuery({});
    };

    useEffect(() => {
        setIsLoadingScholarships(true);
        let filteredData = scholarshipData;

        Object.keys(selectedFiltersQuery).forEach((filterCategory) => {
            const filters = selectedFiltersQuery[filterCategory];

            if (filters.length > 0) {
                filteredData = filteredData.filter((scholarship) => {
                    switch (filterCategory) {
                        case 'Course Level':
                            const courseLevelMapping: { [key: string]: string[] } = {
                                'Undergraduate': ['ug', 'Undergrad', '-'],
                                'Postgraduate': ['pg', 'Masters'],
                                'PhD': ['phd', 'Phd', 'PHD'],
                            };
                            return filters.some((filter) =>
                                courseLevelMapping[filter]?.includes(scholarship.courseLevel)
                            );
                        case 'Scholarship Amount':
                            const parseINR = (benefits: string): number | null => {
                                const inrMatch = benefits.match(/INR\s?([\d,]+)/i);
                                return inrMatch ? parseInt(inrMatch[1].replace(/,/g, ''), 10) : null;
                            };

                            const inrValue = parseINR(scholarship.benefits);

                            if (scholarship.benefits.toLowerCase().includes('variable') || !inrValue) {
                                return false;
                            }

                            return filters.some((amount) => {
                                if (amount === 'Up to $10,000') {
                                    return inrValue <= 10 * 100000;
                                } else if (amount === 'Up to $20,000') {
                                    return inrValue <= 20 * 100000;
                                }
                                return false;
                            });
                        case 'Course Applicable':
                            return filters.some((course) => scholarship.description.includes(course));
                        case 'Scholarship Type':
                            const scholarshipTypeMapping: { [key: string]: string[] } = {
                                'Merit-based': ['Merit-based', 'Merit based', 'Merit & Need based', 'Merit-Based'],
                                'Need-based': ['Need-based', 'Need based', 'Need Based', 'Merit & Need based'],
                            };
                            return filters.some((type) => scholarshipTypeMapping[type]?.includes(scholarship.scholarshipType));
                        // case 'Special Restrictions':
                        //     return filters.includes(scholarship.specialRestrictions) || filters.includes('None');
                        case 'Scholarship Applicability':
                            return filters.includes(scholarship.country === 'India' ? 'Domestic' : 'International');
                        case 'Deadline':
                            return filters.some((deadline) =>
                                deadline === 'Before June'
                                    ? new Date(scholarship.deadline) < new Date('2024-06-01')
                                    : new Date(scholarship.deadline) >= new Date('2024-06-01')
                            );
                        case 'Student Citizenship':
                            const scholarshipStudentMapping: { [key: string]: string[] } = {
                                'US': ['US', 'us', 'Us', 'united states', 'United States',],
                                'Canada': ['Canada', 'canada', 'CANADA'],
                                'International': ['Multiple'],
                            };
                            return filters.some((citizenship) => scholarshipStudentMapping[citizenship]?.includes(scholarship.country));
                        default:
                            return true;
                    }
                });
            }
        });
        setFilteredScholarships(filteredData);
        setIsLoadingScholarships(false);
    }, [selectedFiltersQuery]);


    const handleSubmitToggle = (values: FormValues) => {
        applyService({ ...values, service: 'Scholarships', number: values.countryCode + values.number })
            .unwrap()
            .then((res) => {
                toast.success('Service applied successfully!', {
                    style: { marginTop: '80px' },
                });
            })
            .catch((err) => {
                toast.error(err?.data?.message, {
                    style: { marginTop: '80px' },
                });
            });
    };

    return (
        <div>
            <Nav>
                <div className='home-page'>
                    <Banner
                        title={<>Scholarships</>}
                        description={<>Explore the scholarships based on your merits and needs.</>}
                        imageSrc="/services/scholarship.svg"
                    />
                    <div className='flex flex-col lg:flex-row justify-center gap-10'>
                        <SideAccordian
                            selectedFiltersQuery={selectedFiltersQuery}
                            onFilterChange={handleFilterChange}
                            onClearAll={handleClearAllFilters}
                        />
                        <ScholarshipCard
                            selectedFilters={selectedFiltersQuery}
                            onFilterRemove={handleFilterRemove}
                            scholarships={filteredScholarships}
                            isLoading={isLoadingScholarships}
                        />
                    </div>
                    <FAQ topic='services/scholarship' />
                    <Services handleSubmitToggle={handleSubmitToggle} title="Scholarship" isLoading={isLoading} />
                </div>
                <Footer />
            </Nav>
        </div>
    );
};

export default Page;
