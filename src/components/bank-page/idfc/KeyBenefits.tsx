import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const KeyBenefits = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center '>
                Key Benefits of
                <span className='text-gradient'> IDFC First Bank </span>
            </h2>
            <div className='lg:px-20 md:px-10 px-4 mt-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Loan Amount up to ₹1.5 Cr:</strong>  Students can get up to 1.5 crore for an education loan with IDFC First Bank, helping cover tuition fees and other education costs.</p>,
                            <p><strong>Pre-Admission Sanction Option:</strong>  Students can be sanctioned a pre-admission loan to show proof of funds for admission to their preferred course or university.</p>,
                            <p><strong>Collateral-Free Loans up to ₹75 Lakhs:</strong>  Students do not need to put up any collateral for an education loan of up to 75 lakhs.</p>,
                            <p><strong>100% Financing Available: </strong>  Students with exceptional profiles who have secured admission to premier institutions can avail of 100% loan financing. </p>,
                            <p><strong>Loan Tenure up to 15 Years:</strong>   IDFC First Bank offers a loan tenure of up to 15 years, including the moratorium period, to ease the financial burden on students..</p>,
                            <p><strong>End-to-End Doorstep Service:</strong>   Students can now benefit from online applications for loan services of IDFC First Bank, they do not need to visit a bank branch anymore.</p>,
                            <p><strong>Personalized Loan Solutions:</strong>  Education loans with IDFC First Bank can be fully customized and structured according to a student's unique financial needs and resources.</p>,
                            <p><strong>Tax Benefits Under Section 80E:</strong>  Students who are repaying an IDFC First Bank education loan are eligible for income tax benefits under Section 80E on the interest paid.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start md:gap-4 gap-2">
                                <CheckCircleIcon className="text-[#0066FF]" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default KeyBenefits
