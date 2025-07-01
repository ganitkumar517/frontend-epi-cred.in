import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { useRouter } from 'next/navigation';

const Types = () => {
    const router = useRouter();

    const column = [
        {
            bank: 'Maximum Loan Amount You Can Get',
            interestRate: 'Up to ₹ 2 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> Typically, around ₹ 50 Lakhs (may vary)</li>
                </ul>
            ),
        },
        {
            bank: 'Interest Rates',
            interestRate: 'Interest rates are lower here',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Higher interest rates due to increased risk</li>
                </ul>
            ),
        },
        {
            bank: 'Eligibility',
            interestRate: 'Less strict because of collateral',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Stricter and depends on credit score and co-applicant's income as well</li>
                </ul>
            ),
        },
        {
            bank: 'Processing Time',
            interestRate: 'Longer (can take 2-4 weeks)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Faster (typically 1 week)</li>
                </ul>
            ),
        },
    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types of  <span className='text-gradient'> Educational Loan Available</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Two types of loans are available in the market to choose from secured education loan and unsecured education loan. Here is a breakdown:Two types of loans are available in the market to choose from secured education loan and unsecured education loan. Here is a breakdown:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Secured educational loan</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "As the name says, 'secured', which means if you opt for a secured loan, you will need to provide something as security to the lender. This security is called collateral. Some good examples of collateral are property, FDs and life insurance.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Unsecured educational loan</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "In this, lenders do not ask for any collateral. They may ask you to have a co-applicant (also known as a co-signer). The co-signer or co-applicant will also be liable to repay the loan in legal terms.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Secured vs  <span className='text-gradient'>Unsecured Loans  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>The comparison table below, will provide you more insights about these two categories:</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Factor</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Secured Education Loan </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Unsecured Education Loan </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='flex flex-col justify-center items-center'>
                <button
                    className="shin bg-custom-effect p-2 w-full md:text-base text-sm lg:w-[600px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    onClick={() => router.push('/education-loan-eligibility-checker')}
                >
                    Check Your Education Loan Eligibility
                </button>
            </div>


        </div>
    );
};

export default Types;
