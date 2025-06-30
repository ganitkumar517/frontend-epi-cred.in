import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanAmount = () => {

    const publics = [
        {
            bank: 'SBI',
            interestRate: '₹ 1.5 Crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li> 1.5 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Union Bank of India',
            interestRate: '₹ 1.5 Crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Punjab National Bank',
            interestRate: '₹ 1.5 Crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Secured: Up to 1.5 Cr </li>
                    <li>Unsecured: Up to 40 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'Bank of India',
            interestRate: '₹ 1.5 Crore',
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
            interestRate: '₹ 40 Lakhs for unsecured loans and 1.5 Crore for secured loans',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 45 lakh</li>
                </ul>
            ),
        },
        {
            bank: 'IDFC First Bank',
            interestRate: '₹ 20 Lakhs for unsecured and ₹ 1 Crore for secured',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1 Cr</li>
                </ul>
            ),
        },
        {
            bank: 'Axis Bank',
            interestRate: '₹ 75 Lakhs for unsecured and ₹ 2 Crore for secured',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 75 lakh</li>
                </ul>
            ),
        },
    ];

    const nbfc = [
        {
            bank: 'Credila',
            interestRate: '1.5 Crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1-1.25% of loan amount + GST </li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services',
            interestRate: '₹ 80 Lakhs',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1-1.25% of loan amount + GST </li>
                </ul>
            ),
        },
        {
            bank: 'InCred ',
            interestRate: '50 Lakhs',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo Finserve',
            interestRate: '75 Lakhs',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not specified</li>
                </ul>
            ),
        },
        {
            bank: 'Leap Finance',
            interestRate: '50 Lakhs',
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
            <p className='md:text-sm text-xs font-light '>Public sector banks offer education loans with maximum amounts generally ranging from ₹40 lakhs to ₹1.5 crore, catering to a variety of study needs.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Maximum Loan Amount</TableCell>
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
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='lg:text-xl text-sm  md:text-base font-bold text-center'>
                Private    <span className='text-gradient'>Sector Banks  </span>
            </h3>
            <p className='md:text-sm text-xs font-light '>Top private sector banks provide flexible loan amounts, from unsecured loans as low as ₹20 lakhs to secured loans up to ₹2 crore, to support your education goals.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Maximum Loan Amount</TableCell>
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
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='lg:text-xl text-sm  md:text-base font-bold text-center'>
                <span className='text-gradient'>NBFCs  </span>
            </h3>
            <p className='md:text-sm text-xs font-light '>Leading NBFCs also offer competitive education loan amounts, with maximum limits ranging between ₹50 lakhs and ₹1.5 crore, giving you more options for funding your studies.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/2 md:text-sm text-xs'>Maximum Loan Amount</TableCell>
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
