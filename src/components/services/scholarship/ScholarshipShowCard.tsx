import React from 'react'
import Australia from '../../../../public/country-flag/Australia.svg'
import Canada from '../../../../public/country-flag/Canada.svg'
import France from '../../../../public/country-flag/France.svg'
import Germany from '../../../../public/country-flag/Germany.svg'
import Image from 'next/image'

const ScholarshipShowCard = () => {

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
        },]
  return (
    <div>
      {scholarships.map((scholarship) => (
          <div
            key={scholarship.id}
            className="w-[966px] md:h-[380px] border-gradient rounded-2xl border bg-[#F7FAFF] lg:mt-16 mt-8 "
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

              
            </div>
          </div>
        ))}
    </div>
  )
}

export default ScholarshipShowCard
