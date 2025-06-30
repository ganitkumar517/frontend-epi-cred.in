import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { useRouter } from 'next/navigation';

const Types = () => {
    const router = useRouter();

    const column = [
        {
            bank: 'Risk to Borrower ',
            interestRate: 'Risk of losing collateral if payments are missed',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> No asset seizure, but missed payments affect credit score</li>
                </ul>
            ),
        },
        {
            bank: 'Loan Amount ',
            interestRate: 'Generally higher, often 1.5 Crore (approx. $180,000) based on collateral value',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Lower amounts, typically 50 Lakhs (approx. $60,000)</li>
                </ul>
            ),
        },
        {
            bank: 'Collateral Requirement ',
            interestRate: 'Requires collateral (e.g.,    property, fixed deposit)',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>No collateral required</li>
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
            bank: 'Interest Rates ',
            interestRate: 'Generally lower due to reduced lender risk',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Slightly higher due to increased risk for lenders</li>
                </ul>
            ),
        }

    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types of  <span className='text-gradient'> Educational Loan Available</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>International students have the option of choosing from two different types of education loans to fund their dreams. These are:</p>
            <p className='md:text-sm text-xs font-light '>Let's look at the specifications of a Secured vs an Unsecured education loan to France.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Secured educational loan</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "For a secured loan applicants need to put up some security with their lender. The collateral or security can be a movable or immovable asset like fixed deposits (FDs), insurance policies, and other valuable possessions.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Unsecured educational loan</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Students who cannot put up any collateral usually get an unsecured loan. This loan typically has a higher interest rate and requires a co-applicant or co-signer. The loan amount is determined based on the co-applicant's income and credit score as assessed by organizations like CIBIL.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]  md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Secured vs  <span className='text-gradient'>Unsecured Loans  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>A detailed comparison between Secured vs Unsecured education loan to the UK, based on collateral requirement, risk of borrower, interest rates, approval process and loan amount.</p>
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
