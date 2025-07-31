'use client';
import React, { useRef, useEffect, useState } from 'react';
import Banner from '../../../components/common/Banner';
import Nav from '@/components/common/Nav';
import FAQ from '@/components/home/FAQ';
import Footer from '@/components/common/Footer';
import { useApplyServicesMutation } from '@/store/api/servicesApi';
import toast from 'react-hot-toast';
import Services from '../common/Services';
import ScholarshipCard from './ScholarshipCard';
import SideAccordian from './SideAccordian';
import { useLazyConvertCurrencyQuery } from '@/store/api/toolsApi';
import { useRouter, useSearchParams } from 'next/navigation'; // Import useSearchParams
import ServiceBanner from '@/components/common/ServiceBanner';
import ClaimFormDialog from '@/components/trending-page/ClaimFormDialog';
import ScholarshipServiceForm from '@/components/common/forms/services/ScholarshipServiceForm';

interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

interface Scholarship {
    title: string;
    description: string;
    sourceCategory: string;
    deadline: string;
    country: string;
    courseLevel: string;
    specialRestrictions: string;
    scholarshipType: string;
    TuitionFeesCoverage: string | number;
    TuitionFeesCurrencyCode: string;
    convertedAmount?: number | null;
}

const scholarshipData = require('../../../constants/scholarshipsData.json') as Scholarship[];

const useDebounce = <T,>(value: T, delay: number): T => {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
};

const Page = () => {
    const [applyService, { isLoading }] = useApplyServicesMutation();
    const searchParams = useSearchParams(); // Use useSearchParams to get query parameters
    const [selectedFiltersQuery, setSelectedFiltersQuery] = useState<{ [key: string]: string[] | number[] }>(() => {
        // Parse query parameters on initial load using useSearchParams
        const initialFilters: { [key: string]: string[] } = {};
        if (searchParams.get('country')) initialFilters['Country'] = [searchParams.get('country')!];
        if (searchParams.get('scholarshipType')) initialFilters['Scholarship Type'] = [searchParams.get('scholarshipType')!];
        if (searchParams.get('courseLevel')) initialFilters['Course Level'] = [searchParams.get('courseLevel')!];
        return initialFilters;
    });
    const [sliderValues, setSliderValues] = useState<{ [key: string]: number[] }>({
        'Scholarship Amount': [],
        Percentage: [],
    });
    const [activeFilter, setActiveFilter] = useState<'Scholarship Amount' | 'Percentage' | null>(null);
    const [convertedScholarships, setConvertedScholarships] = useState<Scholarship[]>(scholarshipData);
    const [filteredScholarships, setFilteredScholarships] = useState<Scholarship[]>(scholarshipData);
    const [isLoadingScholarships, setIsLoadingScholarships] = useState(false);

    const debouncedSliderValues = useDebounce(sliderValues, 100);
    const [fetchConversion] = useLazyConvertCurrencyQuery();
    const router = useRouter();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const handleSliderChange = (title: 'Scholarship Amount' | 'Percentage', values: number[]) => {
        setActiveFilter(title);
        setSliderValues((prev) => ({
            ...prev,
            [title]: values,
        }));
    };

    const scholarshipSectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const convertCurrencies = async () => {
            const updatedScholarships = await Promise.all(
                scholarshipData.map(async (scholarship) => {
                    const { TuitionFeesCoverage, TuitionFeesCurrencyCode } = scholarship;
                    if (!TuitionFeesCurrencyCode) return { ...scholarship, convertedAmount: null };
                    const amountMatch =
                        typeof TuitionFeesCoverage === 'string' &&
                        TuitionFeesCoverage.match(/(\d[\d,]*)/);
                    const amount = amountMatch ? parseInt(amountMatch[0].replace(/,/g, ''), 10) : 0;
                    if (amount) {
                        const result = await fetchConversion({
                            from: TuitionFeesCurrencyCode,
                            to: 'INR',
                            amount,
                        }).unwrap();
                        return { ...scholarship, convertedAmount: result?.convertedAmount || amount };
                    }
                    return { ...scholarship, convertedAmount: null };
                })
            );
            setConvertedScholarships(updatedScholarships as Scholarship[]);
        };
        convertCurrencies();
    }, [fetchConversion]);

    useEffect(() => {
        setSelectedFiltersQuery((prevQuery) => ({
            ...prevQuery,
            'Scholarship Amount': [...(debouncedSliderValues['Scholarship Amount'] as number[])],
            Percentage: [...(debouncedSliderValues['Percentage'] as number[])],
        }));
    }, [debouncedSliderValues]);

    useEffect(() => {
        setIsLoadingScholarships(true);
        let filteredData = convertedScholarships;

        Object.keys(selectedFiltersQuery).forEach((filterCategory) => {
            const filters = selectedFiltersQuery[filterCategory];
            if (filters.length > 0) {
                filteredData = filteredData.filter((scholarship) => {
                    switch (filterCategory) {
                        case 'Scholarship Amount':
                            if (activeFilter !== 'Scholarship Amount') return true;
                            const [minAmount, maxAmount] = filters as number[];
                            const scholarshipAmount = scholarship.convertedAmount || 0;
                            return scholarshipAmount >= minAmount && scholarshipAmount <= maxAmount;

                        case 'Percentage':
                            if (activeFilter !== 'Percentage') return true;
                            const [minPercentage, maxPercentage] = filters as number[];
                            const scholarshipPercentage =
                                typeof scholarship.TuitionFeesCoverage === 'string'
                                    ? parseInt(
                                        scholarship.TuitionFeesCoverage.replace('%', '').trim(),
                                        10
                                    )
                                    : null;
                            return (
                                scholarshipPercentage !== null &&
                                scholarshipPercentage >= minPercentage &&
                                scholarshipPercentage <= maxPercentage
                            );

                        case 'Deadline':
                            return filters.some((deadline) =>
                                deadline === 'Before June'
                                    ? new Date(scholarship.deadline) < new Date('2024-06-01')
                                    : new Date(scholarship.deadline) >= new Date('2024-06-01')
                            );

                        case 'Course Level':
                            return (filters as string[]).some((filter) =>
                                scholarship.courseLevel?.split(', ').includes(filter)
                            );

                        case 'Country':
                            return (filters as string[]).some((selectedCountry) => {
                                if (!selectedCountry) return false;
                                // Always include scholarships with country "Global"
                                if (
                                    scholarship.country &&
                                    scholarship.country.toLowerCase() === 'global'
                                ) {
                                    return true;
                                }
                                // Otherwise, match selected country
                                return (
                                    scholarship.country &&
                                    scholarship.country
                                        .toLowerCase()
                                        .includes(selectedCountry.toLowerCase())
                                );
                            });

                        case 'Scholarship Type':
                            return (filters as string[]).some(
                                (type) =>
                                    scholarship.scholarshipType?.toLowerCase() === type.toLowerCase()
                            );

                        default:
                            return true;
                    }
                });
            }
        });

        setFilteredScholarships(filteredData);
        setIsLoadingScholarships(false);
    }, [selectedFiltersQuery, convertedScholarships]);

    const handleClearAllFilters = () => {
        setSelectedFiltersQuery({});
        setSliderValues({
            'Scholarship Amount': [],
            Percentage: [],
        });
        setActiveFilter(null);
    };

    const handleFilterRemove = (title: string, filter: string | number) => {
        setSelectedFiltersQuery((prevFilters) => {
            const updatedFilters: { [key: string]: string[] | number[] } = { ...prevFilters };
            const existingFilters = updatedFilters[title] as (string | number)[];
            const newFilters = existingFilters.filter((f) => f !== filter);
            if (newFilters.length === 0) {
                delete updatedFilters[title];
            } else {
                updatedFilters[title] = typeof filter === 'string'
                    ? (newFilters as string[])
                    : (newFilters as number[]);
            }
            return updatedFilters;
        });
    };

    const handleFilterChange = (title: string, filter: string | number) => {
        setSelectedFiltersQuery((prevQuery) => {
            const existingFilters = (prevQuery[title] || []) as (string | number)[];
            const updatedFilters = existingFilters.includes(filter)
                ? existingFilters.filter((f) => f !== filter)
                : [...existingFilters, filter];
            return {
                ...prevQuery,
                [title]: typeof filter === 'string'
                    ? (updatedFilters as string[])
                    : (updatedFilters as number[]),
            };
        });
    };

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
                <div className="home-page">
                    <ServiceBanner
                        title="SCHOLARSHIPS"
                        listItems={[
                            'Find Scholarships for Your Course & Country',
                            'Apply with Expert Guidance',
                            'Get Funding for Tuition & Living Costs',
                            'Scholarships with No Repayment Option',
                        ]}
                        button1Text="Explore Scholarships"
                        button2Text="Finance for Abroad Studies"
                        rightImageSrc="/refer-earn/scholarship-banner.png"
                        rightImageClassName="xl:w-[600px] xl:h-[400px] lg:w-[500px] w-[370px] lg:h-full h-[300px] hidden md:block"
                        absoluteImageClassName="xl:w-[500px] xl:h-[300px] lg:w-[400px] lg:h-[200px] w-[200px] h-[150px] "
                        absoluteImageSrc="/refer-earn/scholarship.png"
                        absoluteImageWidth={500}
                        absoluteImageHeight={500}
                        onButton1Click={() => {
                            // Try to scroll to the filter section first, fallback to scholarshipSectionRef if not found
                            const filterDiv = document.getElementById('filter');
                            if (filterDiv) {
                                const y = filterDiv.getBoundingClientRect().top + window.pageYOffset - 80;
                                window.scrollTo({ top: y, behavior: 'smooth' });
                            } else if (scholarshipSectionRef.current) {
                                const y = scholarshipSectionRef.current.getBoundingClientRect().top + window.pageYOffset - 80;
                                window.scrollTo({ top: y, behavior: 'smooth' });
                            }
                        }}
                        onButton2Click={() => setIsDialogOpen(true)}
                    />

                    <ClaimFormDialog
                        isShow={isDialogOpen}
                        onClose={handleFormClose}
                        prize="Scholarship"
                        onClickName="Scholarship"
                        leadBySource={
                            typeof window !== 'undefined' ? window.location.href : 'fallback-url'
                        }
                    />

                    {/* 🎯 Scroll target */}
                    <div
                        ref={scholarshipSectionRef}
                        className="flex flex-col  justify-center gap-10 mt-20"
                    >
                        <SideAccordian
                            selectedFiltersQuery={selectedFiltersQuery}
                            onSliderChange={handleSliderChange}
                            onClearAll={handleClearAllFilters}
                            onFilterChange={handleFilterChange}
                        />
                        <ScholarshipCard
                            selectedFilters={selectedFiltersQuery}
                            onFilterRemove={handleFilterRemove}
                            scholarships={filteredScholarships}
                            isLoading={isLoadingScholarships}
                        />
                    </div>

                    {/* <FAQ topic="services/scholarship" /> */}
                    <div id='form' className='pt-12'>
                        <ScholarshipServiceForm onClickName='apply now button' countryName='' />
                    </div>
                    {/* <Services handleSubmitToggle={handleSubmitToggle} title="Scholarship" isLoading={isLoading} /> */}
                </div>
                <Footer />
            </Nav>

        </div>
    );
};

export default Page;