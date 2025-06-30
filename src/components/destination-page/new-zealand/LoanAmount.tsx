import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanAmount = () => {

    const publics = [
        {
            bank: 'State Bank of India',
            interestRate: 'Up to ₹ 3.00 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 15 years</li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: '1.5 Cr for premier institution and 50 lakhs for non-premier institutions',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 7.50 Lakh: NIL</li>
                    <li>Above Rs. 7.50 Lakh: 1% of loan amount maximum Rs. 10,000</li>
                </ul>
            ),
        },
        {
            bank: 'Bank of Baroda',
            interestRate: 'Up to ₹ 1.5 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 15 years</li>
                </ul>
            ),
        },
        {
            bank: 'PNB',
            interestRate: 'Need based Finance',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 15 years</li>
                </ul>
            ),
        }
    ];

    const privates = [
        {
            bank: 'ICICI Bank',
            interestRate: 'Up to ₹ 3 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 12 years</li>
                </ul>
            ),
        },
        {
            bank: 'Axis Bank',
            interestRate: 'Unsecured: Up to ₹ 75 lakhs Secured: No upper limit',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 15 years</li>
                </ul>
            ),
        },
        {
            bank: 'HDFC Bank',
            interestRate: 'Up to ₹ 1.5 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 15 years</li>
                </ul>
            ),
        },
    ];

    const nbfc = [
        {
            bank: 'Avanse',
            interestRate: 'Unsecured loan up to ₹ 1.25 crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 12 years</li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo',
            interestRate: '100% Coverage',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 10 years</li>
                </ul>
            ),
        },
        {
            bank: 'InCred Finance',
            interestRate: 'Unsecured loan up to ₹ 80 lakhs',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 10 years</li>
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
            <h2 className='md:text-xl  text-base font-bold text-center'>
                Public   <span className='text-gradient'>Sector Banks  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Public sector banks remain a primary choice for many students due to their widespread presence and comparatively lower processing fees. Below is an overview of loan amounts offered by major public banks for education loans.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Amount</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Tenure</TableCell>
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
            <h2 className='md:text-xl  text-base font-bold text-center'>
                Private    <span className='text-gradient'>Sector Banks  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Top private sector banks offer education loans for studying in New Zealand. You can borrow up to ₹3 crore and repay over flexible tenures of up to 15 years, as shown in the table.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Amount</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Tenure</TableCell>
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
            <h2 className='md:text-xl  text-base font-bold text-center'>
                <span className='text-gradient'>NBFCs  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Here’s a look at some of the top NBFCs offering education loans to study in New Zealand, including loan amounts and repayment tenure options to suit your needs. </p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Amount</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Tenure </TableCell>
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
