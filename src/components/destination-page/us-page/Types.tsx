import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { useRouter } from 'next/navigation';

const Types = () => {
    const router = useRouter();

    const column = [
        {
            bank: 'Collateral Requirements',
            interestRate: 'Requires collateral (e.g., property, vehicle)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> No collateral required</li>
                </ul>
            ),
        },
        {
            bank: 'Risk to Borrower',
            interestRate: 'Risk of losing collateral if payments are missed ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>No asset seizure, but missed payments affect credit score</li>
                </ul>
            ),
        },
        {
            bank: 'Interest Rate',
            interestRate: 'Generally lower due to reduced lender risk  ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Slightly higher due to increased risk for lenders </li>
                </ul>
            ),
        },
        {
            bank: 'Approval Process',
            interestRate: 'More extensive application process, may require appraisal',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Generally quicker approval process</li>
                </ul>
            ),
        },
        {
            bank: 'Loan Amount',
            interestRate: 'Generally higher, often 1.5 Crore (approx. $180,000) based on collateral value',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Lower amounts, typically 50 Lakhs (approx. $60,000)</li>
                </ul>
            ),
        }

    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types Of <span className='text-gradient'> Loan Available </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>So, now you have a good idea about the expenses you will have to bear for your higher education in the USA, and in most cases, you will need an education loan to fund your studies. In this section, we will understand the types of loans that are offered and from which you can choose.  </p>
            <p className='md:text-sm text-xs font-light '>The first type of loan is a secured loan, where you have to provide something as collateral against the loan amount. The security can be whatever you own, like your car, property, FDs, Shares, or anything else money-wise. Then there are unsecured loans. In an unsecured loan, you will never have to offer something as collateral. But with an unsecured loan, lenders will generally ask you to provide a co-applicant who, together with the principal borrower (the student), will have to pay back the loan. That gives the lender more security.</p>
            <h3 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Secured vs  <span className='text-gradient'>Unsecured Loans  </span>
            </h3>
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
                    onClick={() => router.push('./eduction-loan-eligibility-checker')}
                    className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom"
                >
                    Check Your Education Loan Eligibility
                </button>
            </div>


        </div>
    );
};

export default Types;
