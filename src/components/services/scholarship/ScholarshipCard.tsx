import React from 'react'
import Image from 'next/image'
import Australia from '../../../../public/country-flag/Australia.svg'
import Canada from '../../../../public/country-flag/Canada.svg'
import France from '../../../../public/country-flag/France.svg'
import Germany from '../../../../public/country-flag/Germany.svg'
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/navigation'


const scholarships = [
  {
    id: 1,
    title: 'Cornell University Tata Scholarship 2025',
    fundingType: 'Partial Funding',
    deadline: '12,Sept 2024',
    restriction: 'None',
    scholarshipType: 'Merit Based',
    course: 'UG',
    countries: [Australia, France, Germany, Canada],
  },
  {
    id: 2,
    title: 'Oxford University Rhodes Scholarship 2025',
    fundingType: 'Full Funding',
    deadline: '15,Oct 2024',
    restriction: 'UK Citizens only',
    scholarshipType: 'Merit Based',
    course: 'PG',
    countries: [Australia, Germany],
  },
  // Add more scholarships as needed
];

interface ScholarshipCardProps {
  selectedFilters: string[]; 
  onFilterRemove: (filter: string) => void; 
}

const ScholarshipCard: React.FC<ScholarshipCardProps> = ({ selectedFilters, onFilterRemove }) => {
  const router = useRouter();

  const handleViewDetails = (title: string) => {
    const universitySlug = title.toLowerCase().replace(/ /g, '-');
    router.push(`/services/scholarships/${universitySlug}`);
  };
  return (
    <div >
     
      <div className='pt-2'>
        <div className='flex justify-between py-2'>
          <p className='text-[#3A3A3A] font-bold text-xl'>{scholarships.length} Scholarships Found</p>
          <div className='flex gap-2 bg-[#F9FBFF] p-2 rounded-full'>
          <p className='text-[#7E7E7E] text-sm  font-semibold pt-1'>Sort by :</p>
          <select className='font-bold gap-4 outline-none bg-transparent'>
          <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="i-old">I Old</option>
          </select>


          </div>
        </div>
        <div className='flex gap-2 mb-4'>
          {selectedFilters.map((filter, index) => (
            <div
              key={index}
              className=' border  px-3 py-2 rounded-full flex items-center'
            >
              <span className='text-base text-[#3A3A3A]'>{filter}</span>
              <button
                className='ml-2 text-sm font-bold '
                onClick={() => onFilterRemove(filter)}
              >
               <CloseIcon/>
              </button>
            </div>
          ))}
        </div>
        {scholarships.map((scholarship) => (
          <div
            key={scholarship.id}
            className="w-[966px] md:h-[400px] rounded-2xl border border-[#E6E6E6] hover:bg-[#F7FAFF] lg:mt-16 mt-8 hover:shadow-[0px_8px_32px_8px_#00000014] transition duration-300 ease-in-out"
          >
            <div className="w-[380px] h-[36px] p-[6px_196px_6px_20px] gap-0 rounded-[8px_0px_45px_0px] shadow-[0px_8px_32px_0px_rgba(0,0,0,0.08)]" 
              style={{background: 'linear-gradient(89.66deg, #AE8625 0.27%, #F7EF8A 28.8%, #D2AC47 82.48%, #EDC967 112.98%)'}}>
              <p className='text-[#3A3A3A] text-base font-semibold'>Provided by University</p>
            </div>

            <div className="sm:p-6 p-4 flex flex-col justify-between ">
              <div className="flex justify-between items-start">
                <p className='text-2xl text-[#02347D] font-bold'>{scholarship.title}</p>
              </div>

              <div className="flex gap-28 items-start pt-6 font-bold">
                <div>
                  <p className="md:text-base text-xl text-[#969696]">Funding Type</p>
                  <p className="md:text-xl text-sm text-[#3A3A3A]">{scholarship.fundingType}</p>
                </div>
                <div>
                  <p className="md:text-base text-xl text-[#969696]">Deadline</p>
                  <p className="md:text-xl text-sm text-[#3A3A3A]">{scholarship.deadline}</p>
                </div>
                <div>
                  <p className="md:text-base text-xl text-[#969696]">Special Restriction</p>
                  <p className="md:text-xl text-sm text-[#3A3A3A]">{scholarship.restriction}</p>
                </div>
              </div>

              <div className="flex gap-32 items-start pt-5 font-bold">
                <div>
                  <p className="md:text-base text-xl text-[#969696]">Scholarship Type</p>
                  <p className="md:text-xl text-sm text-[#3A3A3A]">{scholarship.scholarshipType}</p>
                </div>
                <div>
                  <p className="md:text-base text-xl text-[#969696]">Course</p>
                  <p className="md:text-xl text-sm text-[#3A3A3A]">{scholarship.course}</p>
                </div>
              </div>

              <div className="flex flex-col justify-between items-end pt-3 ">
                <p className='text-[#3A3A3A] text-base font-semibold'>Country</p>
                <div className='flex gap-7 pt-3'>
                  {scholarship.countries.map((country, index) => (
                    <Image key={index} src={country} alt='' width={36} height={36} />
                  ))}
                </div>
              </div>

              <div className="pt-4 w-full">
                <button
                  className=" bg-white hover:bg-custom-effect text-purple-600 hover:text-white border-gradient p-2 w-full rounded-lg font-bold"
                  onClick={() => handleViewDetails(scholarship.title)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ScholarshipCard
