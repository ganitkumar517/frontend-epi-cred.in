import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RateBreakdown = () => {
    const tableData = [
        {
            bank: 'Interest Rate (India)',
            amount: 'Not mentioned ',
        },
        {
            bank: 'Interest Rate (Abroad)',
            amount: ['(7.3% fixed + 5.06% variable)',
                'Fixed interest rate, +5% administrative fee.',
                'Rate depends on the current SOFR (Secured Overnight Financing Rate).',
                'USD 42,000 (USD 40,000',]
        },
        {
            bank: 'Processing Fees',
            amount: '100% Coverage ',
        },
        {
            bank: 'Maximum Loan Amount',
            amount: '4%',
        },
    ]
    return (
        <div className='flex flex-col justify-center items-center  mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>

                <span className='text-gradient'> Prodigy Finance Education Loan</span> Interest Rate Breakdown
            </h2>
            <div className='lg:px-20 md:px-10 px-4 py-6 w-full'>
                <p className=' text-left w-full  md:text-sm text-xs  font-light'>
                    Prodigy Finance's interest rates and loan terms vary based on individual profiles, chosen universities, and programs. Here's an overview of their offerings as of April 2025:
                </p>
            </div>
            <div className='lg:px-20 md:px-10 px-4 py-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='md:text-base text-xs font-bold py-4'>Co-signer Loans (For Indian Residents)</p>
                    <div className="grid grid-cols-1  gap-6">
                        {[
                            <p><strong>No Co-signer Loans:</strong>  Interest rates start at approximately 9.34%, with the Annual Percentage Rate (APR) ranging between 10.5% to 13.5%. These rates are variable, comprising a fixed margin plus a floating base rate.</p>,
                            <p><strong>Co-signer Loans (for Indian Students): </strong>  Introducing co-signer loans has enabled Prodigy Finance to offer lower interest rates, starting at 8.35%. This option can also enhance approval chances for applicants.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="w-full overflow-x-auto px-4 max-w-[1280px]  lg:px-20 pt-6">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ border: '1px solid black' }} aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Key', 'Value'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-xs md:text-sm'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>
                                        {Array.isArray(row.amount) ? (
                                            <ul className="list-disc pl-4">
                                                {row.amount.map((item, i) => (
                                                    <li key={i}>{item}</li>
                                                ))}
                                            </ul>
                                        ) : (
                                            row.amount
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

export default RateBreakdown

