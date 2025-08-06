import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";

const Documents = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base lg:mt-6 md:mt-4  font-bold text-center '>
                Documents Needed for <span className='text-gradient'> Union Bank of India Education Loan</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>To take education loan from Union Bank of India, you must provide certain key documents. The documents will assist the bank to cross-check your information, academic qualifications, and financial records.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            Completed Loan Application Form
                        </p>,
                        <p>
                            Proof of Admission
                        </p>,
                        <p>
                            Academic Records such as certificates of 10th, 12th, and all other qualifying examinations
                        </p>,
                        <p>
                            Scorecards of entrance exams like GRE, GMAT, IELTS, TOEFL, etc., as applicable                        </p>,
                        <p>
                            KYC Documents
                        </p>,
                        <p>
                            Financial Documents (for Co-applicant/Guarantor)
                        </p>,
                        <p>
                            Course Fee and Expense Details
                        </p>,
                        <p>
                            Collateral Documents (if applicable)
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-5 px-4 md:px-6 bg-[#02347D] text-white rounded-3xl py-8 md:py-10 mt-10'>
                <div className='max-w-full  w-full text-center md:text-left'>
                    <p className='font-bold py-4 text-sm'>Get Your Education Loan Without Any Struggle</p>
                    <p className=' text-xs font-light'  >
                        Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
                    </p>

                </div>

                <button onClick={handleTalkToExpert} className='bg-white text-black w-full text-xs md:text-sm md:w-[150px] py-2  rounded-lg'>
                    <p
                        className='font-bold text-center text-gradient text-xs md:text-sm'

                    >
                        Click Here
                    </p>
                </button>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div>
    )
}

export default Documents