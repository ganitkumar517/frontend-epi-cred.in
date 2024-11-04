import React from 'react'
import Projects from './Projects'
import Achievements from './Achievements'

const AcademicDetails = ({ onNext, onPrevious }: { onNext: () => void, onPrevious: () => void }) => {
  return (
    <div className='py-16'>
       <div className='flex justify-center items-center  '>
                <h1 className='text-4xl text-[#020238] font-bold'>Academic Background</h1>
        </div>
                <p className='text-[#DA00FF] text-base flex justify-end py-6 pr-3 font-semibold'>Step 2 <span className='text-[#E6E6E6] px-1'>of 4</span> </p>
        <form className='flex justify-center gap-24 py-6 ml-12  mt-8  w-[900px] rounded-2xl' style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)'}}>
            <div className='flex flex-col gap-6 py-4'>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Highest Education<span className='text-red-700'>*</span></label>
                <select  className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base  block w-[350px] h-[50px] outline-none px-2 rounded-2xl "  required >
                 <option>High School</option>
                  <option>Bachelor's</option>
                  <option>Mater's</option>
                  <option>Doctorate(Ph.d)</option>
                  <option>Other Professional Degree</option>
                </select>
            </div>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Field of Study<span className='text-red-700'>*</span></label>
                <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Relevant Courses</label>
                <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            </div>
            <div className='flex flex-col gap-6 py-4'>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">University/College Name<span className='text-red-700'>*</span></label>
                <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">GPA<span className='text-red-700'>*</span></label>
                <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[350px] h-[50px] outline-none px-2 "  required />
            </div>
            </div>
        </form>
        {/* <div className='py-10'>
            <Projects/>
        </div> */}
        <div className='py-3'>
            <Achievements/>
        </div>
        <div className="flex justify-between px-32 mt-12">
        <button  className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
        onClick={onPrevious}
        >
          <div className="text-gradient">Back</div>
        </button>
        <button  className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
        onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
)
}

export default AcademicDetails


