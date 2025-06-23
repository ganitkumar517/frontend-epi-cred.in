import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const Collateral = () => {

    const column = [
        {
            bank: 'Interest Rate ',
            interestRate: 'Lower ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> Slightly higher   </li>
                </ul>
            ),
        },
        {
            bank: 'Loan Amount ',
            interestRate: 'Higher ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Limited, depending on the profile </li>
                </ul>
            ),
        },
        {
            bank: 'Approval Time ',
            interestRate: 'Longer (due to property verification)  ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Faster   </li>
                </ul>
            ),
        },
        {
            bank: 'Eligibility ',
            interestRate: 'Asset required ',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Strong academic/co-applicant profile </li>
                </ul>
            ),
        },

    ];
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                What is Collateral in an <span className='text-gradient'>Education Loan?  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Collateral refers to an asset, such as fixed deposits, property, or insurance, that a borrower pledges to a lender as security for an education loan. This helps reduce the lender’s risk, especially for large amounts required for studying abroad. In case of loan default, the lender has the legal right to seize and sell the asset to recover their dues.  </p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Collateral vs. Non-Collateral <span className='text-gradient'>Education Loan  </span>
            </h2>
            <div className="overflow-auto w-full ">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 text-xs md:text-sm'>Feature </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3  text-xs md:text-sm'>Collateral Loans (Secured) </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3  text-xs md:text-sm'>Non-Collateral Loans (Unsecured) </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {column.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className=' text-xs md:text-sm'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm'>{row.interestRate}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className=' text-xs md:text-sm' >{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 '>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='font-semibold pb-2'>Choose Collateral Loans If: </p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>You're pursuing expensive courses or studying in the US, UK, or Canada because of the higher cost of study.</p>,
                            <p>Your co-applicant has a weak financial profile.  </p>,
                            <p>You seek lower interest rates and higher amounts. </p>,
                            <p>You own property/assets with clear ownership documents. </p>,
                            <p>Your academic background is weak or feeble. </p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='font-semibold pb-2'> Choose Non-Collateral Loans If: </p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "You have a strong academic background (e.g., high GPA, test scores). ",
                            "Your co-applicant has a stable income and good credit score. ",
                            "You do not own assets or want quicker approval. ",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Collateral;
