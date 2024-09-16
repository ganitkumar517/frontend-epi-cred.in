import React, { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg';
import Image from 'next/image';

const WorkExperience = ({ onNext, onPrevious }: { onNext: () => void, onPrevious: () => void }) => {
  const [companyDetails, setCompanyDetails] = useState({
    companyName: '',
    skillsLearned: '',
    jobTitle: '',
    jobDescription: '',
    projects: '',
  });

  const [experiences, setExperiences] = useState<any[]>([]); // Store all experiences

  // Handle form input changes
  const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCompanyDetails({ ...companyDetails, [e.target.name]: e.target.value });
  };

  // Add a new experience (company + roles)
  const addExperience = () => {
    setExperiences([...experiences, { ...companyDetails }]);
    setCompanyDetails({
      companyName: '',
      skillsLearned: '',
      jobTitle: '',
      jobDescription: '',
      projects: '',
    });
   
  };

  // Delete an experience
  const deleteExperience = (index: number) => {
    const updatedExperiences = experiences.filter((_, expIndex) => expIndex !== index);
    setExperiences(updatedExperiences);
  };

  return (
    <div className='py-16'>
      <div className='flex justify-center items-center gap-24 '>
        <h1 className='text-4xl text-[#020238] font-bold'>Work Experience</h1>
        <p className='text-[#DA00FF] text-base pl-12 pt-3 font-semibold'>Step 3 <span className='text-[#E6E6E6]'>of 4</span> </p>
      </div>
      {experiences.map((exp, expIndex) => (
        <form key={expIndex} className='flex justify-center gap-24 py-6 ml-12 mt-8 w-[900px] rounded-2xl' style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
          <div className='flex flex-col gap-6 py-4'>
            <div>
              <div className="flex justify-between items-center">
                <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Company Name*</label>
                <Image src={Delete} alt="delete" className="mb-2 ml-12 cursor-pointer" onClick={() => deleteExperience(expIndex)} />
              </div>
              <p className="bg-gray-50 items-center pt-3 pl-2 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.companyName}</p>
            </div>
            <div>
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Skills Learned</label>
              <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.skillsLearned}</p>
            </div>
            <div className=''>
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Title</label>
              <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.jobTitle}</p>
            </div>
            <div>
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Description</label>
              <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.jobDescription}</p>
            </div>
            <div>
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Projects you worked on</label>
              <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.projects}</p>
            </div>
          </div>
        </form>))}

      {/* Company Form */}
      <form className='flex justify-center gap-24 py-6 ml-12 mt-8 w-[900px] rounded-2xl' style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
        <div className='flex flex-col gap-6 py-4'>
          <div>
            <div className="flex justify-between items-center">
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Company Name*</label>
              <Image src={Delete} alt="delete" className="mb-2 ml-12 cursor-pointer" onClick={() => setCompanyDetails({ companyName: '', skillsLearned: '', jobTitle: '', jobDescription: '', projects: '', })} />
            </div>
            <input type="text" name="companyName" placeholder='Eg: Amazon' value={companyDetails.companyName} onChange={handleCompanyChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl" required />
          </div>
          <div>
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Skills Learned</label>
            <input type="text" name="skillsLearned" placeholder='Eg: Python, JavaScript, ReactJS' value={companyDetails.skillsLearned} onChange={handleCompanyChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[750px] h-[50px] outline-none px-2" required />
          </div>
          <div className=''>
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Title</label>
            <input type="text" name="jobTitle" placeholder='Eg: Software Developer' value={companyDetails.jobTitle} onChange={handleCompanyChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl" required />
          </div>
          <div>
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Job Description</label>
            <input type="text" name="jobDescription" placeholder='Eg: Responsible for front-end development.' value={companyDetails.jobDescription} onChange={handleCompanyChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[750px] h-[50px] outline-none px-2" required />
          </div>
          <div>
            <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Projects you worked on</label>
            <input type="text" name="projects" placeholder='Eg: Built a chatbot for e-commerce.' value={companyDetails.projects} onChange={handleCompanyChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[750px] h-[50px] outline-none px-2" required />
          </div>
        </div>
      </form>
      <div className='px-20 py-12'>
        <button onClick={addExperience} className="bg-[#91EB8F] text-[#3A3A3A] px-11 py-2 text-base rounded-md font-semibold">
          <AddIcon /> Add Experience
        </button>
      </div>
      <div className="flex justify-between mt-8 px-32">
        <button className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom" onClick={onPrevious}>
          <div className="text-gradient">Previous</div>
        </button>
        <button
          className="shin  border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
          onClick={onNext}>
          <div className="text-gradient">Next</div>
        </button>
      </div>
    </div>
  );
};

export default WorkExperience;
