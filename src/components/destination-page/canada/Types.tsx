import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { useRouter } from 'next/navigation';

const Types = () => {
    const router = useRouter();

    const column = [
        {
            bank: 'Requirement of collateral',
            interestRate: 'Requires collateral(e.g; property, fixed deposits)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> No collateral required; may require a financial co-applicant</li>
                </ul>
            ),
        },
        {
            bank: 'Loan Amount ',
            interestRate: 'Higher loan amount amounts, upto INR 2 crores',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Lower loan amounts, typically up to INR 50 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'Interest Rate',
            interestRate: 'Lower interest rates (7.30% to 11.15%)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Higher interest rates (9% to 14%)</li>
                </ul>
            ),
        },
        {
            bank: 'Processing time ',
            interestRate: 'Longer processing time (15-20 days due to collateral verification)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Faster processing time (3-7 days) due to simpler documentation</li>
                </ul>
            ),
        },
        {
            bank: 'Moratorium Period',
            interestRate: 'Course duration + 6 months',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Course duration +12 months </li>
                </ul>
            ),
        },
        {
            bank: 'Documentation Required',
            interestRate: 'Extensive paperwork including property valuation and guarantor documents',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Minimal paperwork; focuses on co-applicant's financial stability and student's academic records.</li>
                </ul>
            ),
        }

    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types of  <span className='text-gradient'> Loan Available</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>By this stage, you likely have a fair idea of the cost of studying in Canada.. What we have in the next section is an overview of the various loans on offer and the ones you have a selection from. </p>
            <p className='md:text-sm text-xs font-light '>So, to start, we have secured loans, which is where you have to put something down as security for the loan. That can be property you own, like your house, car, fixed deposits, shares, or really anything of value. Then we have unsecured loans. With an unsecured loan, you won't have to put anything down as security. But typically, lenders will want you to bring in a co-applicant who will also be liable to pay back the loan with the main borrower (the student). That makes the lender a bit more comfortable.</p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Secured vs  <span className='text-gradient'>Unsecured Loans  </span>
            </h2>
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
                    onClick={() => router.push('./eduction-loan-eligibility-checker')}
                >
                    Check Your Education Loan Eligibility
                </button>
            </div>


        </div>
    );
};

export default Types;
