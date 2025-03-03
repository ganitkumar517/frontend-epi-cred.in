import React, { useState } from 'react'
import ScholarshipCard from '../services/scholarship/ScholarshipCard';
import { FilterNoneRounded } from '@mui/icons-material';


interface FormValues {
    name: string;
    email: string;
    countryCode: string;
    number: string;
}

const ShowResult = ({ data }: { data: any }) => {


    const [selectedFiltersQuery, setSelectedFiltersQuery] = useState<{ [key: string]: string[] }>({});
    const [filteredScholarships, setFilteredScholarships] = useState(data);
    const [isLoadingScholarships, setIsLoadingScholarships] = useState(false);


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
    return (
        <div>
            <div className='flex flex-col lg:flex-row justify-center gap-10'>
                {filteredScholarships.length < 0 ? (<div className='flex items-center justify-center'>
                    <p>No result found</p>
                </div>) : (<div><ScholarshipCard selectedFilters={selectedFiltersQuery}
                    onFilterRemove={handleFilterRemove}
                    scholarships={filteredScholarships}
                    isLoading={isLoadingScholarships} /></div>)}

            </div>

        </div>
    )
}

export default ShowResult