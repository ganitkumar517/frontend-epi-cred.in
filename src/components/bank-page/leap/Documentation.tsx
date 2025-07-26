import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documentation = () => {
  return (
    <div>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
        Documentation Checklist for
        <span className='text-gradient'> Leap Student Loans</span>
      </h2>
      <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
        To apply for a Leap Finance Education Loan, you’ll need to provide the following documents:
      </p>
      <div className='lg:px-20 md:px-10 px-4'>
        <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
          <p className='md:text-base text-xs font-bold py-4'>Student (Applicant) documents</p>
          <div className="grid grid-cols-1  gap-4">
            {[
              "Application form (fully completed and signed).",
              "Letter of admission from the university (on its letterhead with the address of the Institute).",
              "Cost break-up of the educational program from the Institute.",
              "Two passport size photos (both Applicant and Co-Applicant).",
              "The academic record of the student that should contain 12th board mark sheet, Certificates of subsequent years of education- graduation and post-graduation (if any), Scholarship documents (if applicable).",
              <p><strong>ID Proof:</strong> Passport, PAN card, Voter’s ID card, Driving License or Aadhaar card (any one of these).</p>,
              <p><strong>Address Proof (any one of the following): </strong> Voter’s ID card, Passport, Aadhaar card, Driving license, Ration card.</p>
            ].map((text, index) => (
              <div key={index} className="flex items-center gap-4">
                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                <p className="md:text-sm text-xs">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <p className='md:text-sm text-xs font-light my-9'>Now, the documents needed from your co-signer are different, depending on his or her profession. Your co-applicant may be salaried or self-employed. The documents needed in both cases will be as follows: </p>
        <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
          <p className='md:text-base text-xs font-bold py-4'>Co-applicant (Salaried) Documents</p>
          <div className="grid grid-cols-1  gap-4">
            {[
              "CIBIL Report",
              "Identity proof",
              "Address proof",
              "Last 3 months' salary slip",
              "Last 2 years Form 16 from your employer or last 2 years Income Tax returns",
              "Any other income proof that is not reflected in the above-mentioned documents",
            ].map((text, index) => (
              <div key={index} className="flex items-center gap-4">
                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                <p className="md:text-sm text-xs">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
          <p className='md:text-base text-xs font-bold py-4'>Co-Applicant (Self-employed)</p>
          <div className="grid grid-cols-1  gap-4">
            {[
              "Last 2 years Income Tax Returns",
              "CIBIL report",
              "Last 6 months’ bank statement",
              "Address proof",
              "Proof of office (any one of the following: lease deed, utility bill, or the title deed)",
              "Identity proof",
              "Any other income proof that is not reflected in the above-mentioned documents"
            ].map((text, index) => (
              <div key={index} className="flex items-center gap-4">
                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                <p className="md:text-sm text-xs">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className='mt-16 flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
          <div>
            <p className='md:text-base text-xs font-bold py-4'>Get Your Education Loan Without Any Struggle</p>
            <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
              Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
            </p>
          </div>
          <a href='#form'>
            <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
              <p
                className='font-bold text-center text-gradient '

              >
                Talk To Our Expert
              </p>
            </button>
          </a>
        </div>
      </div>

    </div>
  )
}

export default Documentation
