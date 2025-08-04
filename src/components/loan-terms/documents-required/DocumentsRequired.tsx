import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ClaimFormDialog from "@/components/trending-page/ClaimFormDialog";


const DocumentsRequired = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleTalkToExpert = () => {
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Documents required for a
                <span className='text-gradient'> Domestic Education Loan.</span>
            </h2>

            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>When you apply for education loans within India, consider the following:</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Proof of admission into a recognized Indian institution.",
                        "Detailed breakdown of course fees and associated expenses.",
                        "Collateral documents, if applicable (e.g., property papers, fixed deposits).",
                        "Income proof of the co-applicant, especially for higher loan amounts.",
                        "A duly filled in and signed loan application form.",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6 '>
                Additional Documents for
                <span className='text-gradient'> Education Loans Abroad</span>
            </h2>

            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Studying abroad entails additional documentation:</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        "Valid passport",
                        "Student visa or visa approval documents.",
                        "Offer letter or admission confirmation from a foreign institution.",
                        "Proof of accommodation arrangements.",
                        "Travel itinerary and insurance details.",
                        "Form A2 (for remittance of funds in foreign exchange)."
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>

            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6'>
                Eligibility criteria for the
                <span className='text-gradient'> Education loan?</span>
            </h2>

            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Basic requirement for the education loan is:</h3>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>Nationality: </strong> Must be the citizen of India.</p>,
                        <p><strong>Age Criteria:  </strong>   Most banks require the applicant to be between 18 and 35 years of age. </p>,
                        <p>
                            <strong>Academic Requirements: </strong>
                            <a
                                href="#"
                                className="text-blue-600 underline hover:text-blue-800"
                                onClick={(e) => {
                                    e.preventDefault();
                                    const headings = document.querySelectorAll("h2");
                                    const target = Array.from(headings).find((el) =>
                                        el.textContent?.includes("General Documents for all")
                                    );
                                    if (target) {
                                        target.scrollIntoView({ behavior: "smooth", block: "start" });
                                        target.classList.add("ring-2", "ring-blue-500");
                                        setTimeout(() => {
                                            target.classList.remove("ring-2", "ring-blue-500");
                                        }, 2000);
                                    }
                                }}
                            >
                                Check Here
                            </a>
                        </p>,
                        <p><strong>Co-applicant requirement:  </strong> Stable income source to ensure repayment capability.</p>,
                        <p><strong>Academic performance:   </strong> Minimum 50% in the qualifying examination is mostly required.</p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>



            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6'>
                Documents Required for
                <span className='text-gradient'> Loan Disbursement</span>
            </h2>
            <div >
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Post loan approval, banks may request:</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Signed a loan agreement between the bank and the borrower.",
                            "Disbursement request form specifying the amount and purpose.",
                            "Receipts or invoices for tuition fees, accommodation, or other expenses.",
                            "Academic progress reports or semester results.",
                            "Updated fee structures if there are changes. ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <p className='py-6 md:text-sm text-xs font-light'>Let’s be honest, getting into college is no small task. There’s just so much happening—so many forms, confusing deadlines, and then the biggest stress of all: figuring out how to afford everything. It’s honestly a lot. And when do you throw in education loans? It gets even more overwhelming. There’s paperwork, bank visits, and a lot of things no one explains properly. One thing that helps? Getting your documents sorted early. It might seem like a bit of a headache in the beginning, but trust me, getting all your documents ready early makes life so much easier. You will save yourself from all that education loan stress and those annoying back-and-forth calls with the bank.</p>
            <div className=' mt-6'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 xl:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-justify md:text-left'>
                        If you’re ever confused or not sure what to do, just ask someone for help. You can always call or text an EpiCred advisor or counselor—they’re there to guide you. EpiCred has helped thousands of students get advice on education loans and studying abroad. Whether you talk to someone directly or just get the information you need, it’s a great place to start your journey.
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm  md:w-auto py-2 px-10  rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
            <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Education Loan'
                onClickName="lenders Education Loan"
                leadBySource={typeof window !== 'undefined' ? window.location.href : 'fallback-url'}
            />
        </div >
    )
}

export default DocumentsRequired
