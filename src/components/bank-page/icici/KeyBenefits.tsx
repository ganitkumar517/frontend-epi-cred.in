import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const KeyBenefits = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center '>
                Key Benefits of
                <span className='text-gradient'> ICICI </span>
            </h2>
            <div className='lg:px-20 md:px-10 px-4 mt-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Exclusive Benefits for Professionals:</strong> Special loan terms for government employees, CXOs (Chief Experience Officers ), and individuals with 2+ years of work experience allowing them higher amounts of collateral-free loans and no margin amount.</p>,
                            <p><strong>  100% Loan Coverage:</strong> ICICI education loan offers full financing for academic fees and related educational expenses.</p>,
                            <p><strong>Collateral-Free Loans:</strong> Students who have secured admission to premier institutions can get higher amounts of collateral-free loans.</p>,
                            <p><strong>High Loan Limits for Abroad: </strong> International students can avail up to 3 crores for overseas education loans. </p>,
                            <p><strong>Zero Margin for Premier Institutes:</strong>  No margin amount to be put up upfront by students who secured admission in premier institutions.</p>,
                            <p><strong>Pre-Visa Disbursement:</strong>  Loan amount released before visa issuance for students who want to study abroad. Students can present proof of funds for the visa procedure.</p>,
                            <p><strong>Preferential Forex Rates:</strong> ICICI Bank provides competitive foreign exchange rates for global fee payments.</p>,
                            <p><strong>Quick Loan Disbursement:</strong> Students can benefit from fast processing and timely release of funds.  </p>,
                            <p><strong>Digital Application Process:</strong> 100% online application, students do not need to physically visit a bank branch.</p>,
                            <p><strong>Streamlined International Remittances:</strong>  Various services offered by ICICI bank like "Smart Wire" and "Money2World," allow students benefits of online submissions of details, digital declarations, exchange rate blocking, online tracking, and email notifications thus simplifying and securing transfers to foreign universities.</p>,
                            <p><strong>Canada & UK Banking Services:</strong> Students pursuing higher education in Canada and the UK are eligible for special benefits.</p>,
                            <p><strong>Tax Benefits:</strong>  Students are eligible for Section 80E tax deductions on interest paid on an ICICI education loan.</p>,
                            <p><strong>UK:</strong> Open a digital bank account before arrival, with access to online and mobile banking.</p>,
                            <p><strong>Canada:</strong>  Set up a chequing account remotely to manage finances upon arrival.</p>,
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
