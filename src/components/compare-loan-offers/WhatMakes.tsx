import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';


const WhatMakes = () => {

    // Table data from the image
    const comparisonTableData = [
        {
            lender: 'Bank X',
            interestRate: '11%',
            processingFee: '10000',
            totalRepayment: '16.5 lakhs',
        },
        {
            lender: 'Bank Y',
            interestRate: '12%',
            processingFee: 'Nil',
            totalRepayment: '17.2 lakhs',
        },
        {
            lender: 'NBFC Z',
            interestRate: '12.5%',
            processingFee: '15000',
            totalRepayment: '18.4 lakhs',
        },
    ];

    return (
        <div className='flex flex-col gap-6 mt-6'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                What Makes a Good  <span className='text-gradient'> Education Loan Offer? </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>All education loans are not created equally. The right loan can make your education experience smooth, and the wrong one can turn into a long-term financial nightmare. Here are the major issues to keep in mind when shopping around:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Interest Rate (Fixed or Floating)</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "This is the most obvious cost. Lower is better. You should always check whether the interest is fixed (stays the same) or floating (can change with market conditions). NBFCs offer slightly higher rates but with quicker approval and more flexibility.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Loan Amount Eligibility</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Always make sure the lender can cover your total cost of education. This should ideally include tuition, living expenses, travel, and other essentials like a laptop or books. This becomes more essential if you are going abroad.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Moratorium Period</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "This is the grace period during which you don't have to repay. This is typically while you're studying + 6–12 months after graduation. Longer moratorium = more breathing room.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Processing Fees and Hidden Charges</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Some lenders have no processing charges or small processing charges, while others levy 1–2% of the loan amount. Make sure that you check other hidden charges, prepayment fees, or insurance riders.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Repayment Terms</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Look for flexible tenure options (typically 5–15 years), lower EMI options during the early repayment phase, and support for early repayment without penalty.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <p className='md:text-sm text-xs    font-light'>You should always look at the above aspects when applying for an education loan.</p>
            <p className='md:text-sm text-xs    font-light'>Now, let’s understand this from a simple example. Let’s say you're taking a loan of ₹10 lakhs for a two-year postgraduate course abroad.</p>
            <div className="w-full overflow-x-auto  max-w-[1280px]   mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Lender', 'Interest Rate', 'Processing Fee', 'Total Repayment'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='md:text-sm text-xs'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {comparisonTableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.lender}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.processingFee}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.totalRepayment}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <p className='md:text-sm text-xs    font-light'>If you choose Bank X over NBFC Z, it will save you nearly ₹1.9 lakhs. This is exactly why comparing before applying is not just helpful but financially wise.</p>
        </div>
    )
}

export default WhatMakes
