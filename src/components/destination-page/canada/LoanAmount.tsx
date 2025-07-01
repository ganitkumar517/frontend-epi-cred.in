import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanAmount = () => {

    const publics = [
        {
            bank: 'SBI',
            interestRate: 'Global Ed-Vantage',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Union Bank of India',
            interestRate: 'Education Loan for Premier Abroad',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Punjab National Bank',
            interestRate: 'Udaan',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Secured: Up to 1.5 Cr </li>
                    <li>Unsecured: Up to 40 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: 'Baroda Scholar Scheme',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Bank of India',
            interestRate: 'Star Education Loan',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5 Cr</li>
                </ul>
            ),
        }
    ];

    const privates = [
        {
            bank: 'HDFC',
            interestRate: 'Education Loan',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 45 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'ICICI',
            interestRate: 'Education Loan',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Axis',
            interestRate: 'Education Loan',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 75 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'Kotak Mahindra Bank',
            interestRate: 'Education Loan',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 20 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'Federal Bank',
            interestRate: 'Special Vidya Loan',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 20 lakh</li>
                </ul>
            ),
        }
    ];

    const nbfc = [
        {
            bank: 'Credila',
            interestRate: 'Up to ₹2 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1-1.25% of loan amount + GST </li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services',
            interestRate: 'Up to ₹1.5 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1-1.25% of loan amount + GST </li>
                </ul>
            ),
        },
        {
            bank: 'InCred ',
            interestRate: 'Up to ₹25 lakh',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo Finserve',
            interestRate: 'Up to ₹40 lakh',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
        {
            bank: 'Prodigy Finance',
            interestRate: 'Up to $100,000 USD',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
    ];


    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Loan Amount  <span className='text-gradient'> You Can Avail</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Detailed comparative analysis of public, private banks and NBFCs from whom you can get an education loan. Choose the one which is suited to your unique needs.</p>
            <h3 className='lg:text-xl text-sm  md:text-base font-bold text-center'>
                Public   <span className='text-gradient'>Sector Banks  </span>
            </h3>
            <p className='md:text-sm text-xs font-light '>Public sector banks remain a primary choice for many students due to their widespread presence and comparatively lower processing fees. Below is an overview of loan amounts offered by major public banks for education loans.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Scheme</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs' >Maximum Loan Amount</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {publics.map((row, index) => (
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
            <h3 className='lg:text-xl text-sm  md:text-base font-bold text-center'>
                Private    <span className='text-gradient'>Sector Banks  </span>
            </h3>
            <p className='md:text-sm text-xs font-light '>Private sector banks provide competitive education loan options, often with faster processing and higher loan limits. The table below summarizes their maximum loan amounts.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Scheme</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs' >Maximum Loan Amount</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {privates.map((row, index) => (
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
            <h3 className='lg:text-xl text-sm  md:text-base font-bold text-center'>
                <span className='text-gradient'>NBFCs  </span>
            </h3>
            <p className='md:text-sm text-xs font-light '>NBFCs also offer education loans with flexible options and often easier approval. Below is a comparison of some popular NBFCs and what they offer.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Scheme</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs' >Maximum Loan Amount</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {nbfc.map((row, index) => (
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


        </div>
    );
};

export default LoanAmount;
