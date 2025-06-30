import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanAmount = () => {

    const publics = [
        {
            bank: 'SBI',
            interestRate: '3 Cr',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>10,000 per application for loans above 7.5 Lakh</li>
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
            bank: 'Punjab National Bank',
            interestRate: 'Need based Finance',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1% Minimum Rs. 10000</li>
                    <li>Up to 40.00 Lakh: 1000+GST</li>
                    <li>Above 40 Lakh: 2000+GST</li>
                </ul>
            ),
        },
        {
            bank: 'Union Bank of India',
            interestRate: '1.5cr',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Above 40 Lakh: 2000+GST</li>
                </ul>
            ),
        }
    ];

    const privates = [
        {
            bank: 'HDFC',
            interestRate: 'Get up to Rs.150 lakhs as education loan. Avail loans of up to Rs. 50 lakhs without collateral for select institutes',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to loan amount 7,50,000: NIL</li>
                    <li>Above loan amount 7,50,000: 1%</li>
                </ul>
            ),
        },
        {
            bank: 'ICICI',
            interestRate: 'Up to Rs crore',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 2% of loan amount</li>
                </ul>
            ),
        },
        {
            bank: 'Axis',
            interestRate: 'Unsecured: Up to 75 Lakhs Secured: No upper limit',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 2% of amount + GST</li>
                </ul>
            ),
        },
        {
            bank: 'IDFC First',
            interestRate: 'Secured: Up to 1.5 Cr Unsecured: Up to 75 Lakhs',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Up to 1.5% of the Loan Amount or as per any special scheme run by the bank</li>
                </ul>
            ),
        }
    ];

    const nbfc = [
        {
            bank: 'Leap Finance',
            interestRate: '100% Coverage Unsecured',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>4%</li>
                </ul>
            ),
        },
        {
            bank: 'Avanse Financial Services',
            interestRate: 'Unsecured loan up to 1.25 Cr',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>1% of the loan amount</li>
                </ul>
            ),
        },
        {
            bank: 'Auxilo',
            interestRate: '100% Coverage',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>2% of the sanction loan amount as per Sanction Letter</li>
                </ul>
            ),
        },
        {
            bank: 'InCred',
            interestRate: 'Unsecured loan up to 80 lakhs',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>Not Specified</li>
                </ul>
            ),
        },
        {
            bank: 'Prodigy Finance',
            interestRate: '100% Tuition fees',
            processingFees: (
                <ul style={{ listStyleType: '', paddingLeft: '', margin: 0 }}>
                    <li>USD 500</li>
                </ul>
            ),
        }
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
            <p className='md:text-sm text-xs font-light '>Here is a quick comparison of maximum loan amounts and processing fees offered by leading public sector banks to help you make an informed decision.</p>
            <div className="overflow-auto  max-w-[1280px] w-full mx-auto">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Maximum Loan Amount </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs' >Processing Fees </TableCell>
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
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs' >{row.processingFees}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h2 className='md:text-xl  text-base font-bold text-center'>
                Private    <span className='text-gradient'>Sector Banks  </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Looking beyond public banks? These private lenders provide competitive loan amounts and collateral-free options for top institutes.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Maximum Loan Amount </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Processing Fees </TableCell>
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
            <h2 className=' md:text-xl  text-base font-bold text-center'>
                <span className='text-gradient'>NBFCs  </span>
            </h2>
            <p className=' md:text-sm text-xs font-light '>To help you evaluate your options, the following table outlines the loan features provided by prominent NBFCs.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank Name</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Maximum Loan Amount </TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Processing Fees </TableCell>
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
