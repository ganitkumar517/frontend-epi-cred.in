import React, { useState } from 'react';
import Image from 'next/image';
import Australia from '../../../../public/country-flag/Australia.svg';
import Canada from '../../../../public/country-flag/Canada.svg';
import France from '../../../../public/country-flag/France.svg';
import Germany from '../../../../public/country-flag/Germany.svg';
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/navigation';
import Pagination from '@mui/material/Pagination';
import NotFoundImage from '../../../../public/icons/no-item-found.svg';

interface ScholarshipCardProps {
  selectedFilters: any;
  onFilterRemove: (title: string, filter: string) => void;
  scholarships: any[];
  isLoading: boolean;
}

const ScholarshipCard: React.FC<ScholarshipCardProps> = ({ selectedFilters, onFilterRemove, scholarships, isLoading }) => {
  const router = useRouter();

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const scholarshipsPerPage = 10; // Number of scholarships per page

  // Calculate the number of pages
  const pageCount = Math.ceil(scholarships.length / scholarshipsPerPage);

  // Get the scholarships for the current page
  const displayedScholarships = scholarships.slice(
    (currentPage - 1) * scholarshipsPerPage,
    currentPage * scholarshipsPerPage
  );

  const handleViewDetails = (title: string) => {
    const universitySlug = title.toLowerCase().replace(/ /g, '-');
    router.push(`/services/scholarships/${universitySlug}`);
  };

  // Handle pagination change
  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className='px-4 md:px-8 lg:px-0'>
      <div className='pt-2'>
        <div className='flex justify-between py-2'>
          <p className='text-[#3A3A3A] font-bold text-lg md:text-xl'>{scholarships.length} Scholarships Found</p>
        </div>

        <div className='flex flex-wrap gap-2 mb-4'>
          {Object.keys(selectedFilters).map((category) => (
            selectedFilters[category].map((filter: string, index: number) => (
              <div key={index} className='border px-3 py-1 rounded-full flex items-center text-sm md:text-base'>
                <span className='text-[#3A3A3A] mr-1'>{category}:</span>
                <span className='text-[#3A3A3A]'>{filter}</span>
                <button className='ml-2 text-sm font-bold' onClick={() => onFilterRemove(category, filter)}>
                  <CloseIcon fontSize="small" />
                </button>
              </div>
            ))
          ))}
        </div>

        {displayedScholarships.length > 0 && !isLoading ? displayedScholarships.map((scholarship) => (
          <div
            key={scholarship.id}
            className="rounded-2xl border border-[#E6E6E6] hover:bg-[#F7FAFF] lg:mt-16 mt-8 hover:shadow-[0px_8px_32px_8px_#00000014] transition duration-300 ease-in-out"
          >
            <div
              className="md:w-[380px] w-[280px] h-[36px] p-2 lg:p-[6px_196px_6px_20px] gap-0 rounded-[8px_0px_45px_0px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.08)]"
              style={{ background: 'linear-gradient(89.66deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)' }}
            >
              <p className='text-[#3A3A3A] text-base font-semibold'>Provided by University</p>
            </div>

            <div className="sm:p-6 p-4 flex flex-col justify-between ">
              <div className="flex justify-between items-start">
                <p className='text-xl md:text-2xl text-[#02347D] font-bold'>{scholarship.title}</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-28 items-start pt-4 font-bold">
                <div className='w-full md:w-52 text-start'>
                  <p className="text-sm md:text-base text-[#969696]">Benefits Worth</p>
                  <p className="text-base md:text-xl text-[#3A3A3A]">{scholarship.benefits}</p>
                </div>
                <div className='w-full md:w-52 text-start'>
                  <p className="text-sm md:text-base text-[#969696]">Deadline</p>
                  <p className="text-base md:text-xl text-[#3A3A3A]">{scholarship.deadline}</p>
                </div>
                <div className='w-full md:w-52 text-start'>
                  <p className="text-sm md:text-base text-[#969696]">Special Restriction</p>
                  <p className="text-base md:text-xl text-[#3A3A3A]">{scholarship.specialRestrictions}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-28 items-start pt-4 font-bold">
                <div className='w-full md:w-52 text-start'>
                  <p className="text-sm md:text-base text-[#969696]">Scholarship Type</p>
                  <p className="text-base md:text-xl text-[#3A3A3A]">{scholarship.scholarshipType}</p>
                </div>
                <div className='w-full md:w-52 text-start'>
                  <p className="text-sm md:text-base text-[#969696]">Course Level</p>
                  <p className="text-base md:text-xl text-[#3A3A3A]">{scholarship.courseLevel}</p>
                </div>
              </div>

              <div className="flex flex-col justify-between items-end pt-3">
                <p className="text-sm md:text-base text-[#969696]">Country</p>
                <div className="text-base md:text-xl text-[#3A3A3A] font-semibold">
                  {scholarship.country}
                </div>
              </div>

              <div className="pt-4 w-full">
                <button
                  className="bg-white hover:bg-custom-effect text-purple-600 hover:text-white border-gradient p-2 w-full rounded-lg font-bold"
                  onClick={() => handleViewDetails(scholarship.title)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        )) : isLoading ?
          <div className='relative h-[500px] w-full flex justify-center items-center'>...Loading</div>
          : (
            <div className='text-center flex flex-col gap-2 justify-center items-center w-full p-10 border rounded-lg shadow-md hover:shadow-[0px_8px_32px_8px_#00000014] transition duration-300 ease-in-out'>
              <Image src={NotFoundImage} alt='not-found-image' width={300} height={400} />
              <p className="h-12 font-bold text-4xl mt-6 text-gradient">Scholarships Not Found</p>
              <p className='w-full text-center text-xl'>Please select valid filters</p>
            </div>
          )}

        {/* Pagination Component */}
        <div className="flex justify-center mt-8">
          <Pagination
            count={pageCount}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
          />
        </div>
      </div>
    </div>
  );
};

export default ScholarshipCard;
