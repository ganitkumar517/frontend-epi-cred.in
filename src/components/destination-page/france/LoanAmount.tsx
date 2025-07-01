import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const LoanAmount = () => {

    // --- Public Banks Table Data from Image ---
    const publics = [
        {
            bank: 'State Bank of India',
            scheme: 'Global Ed-Vantage',
            maxAmount: 'Up to 1.5 Cr',
        },
        {
            bank: 'Union Bank of India',
            scheme: 'Education Loan for Premier Abroad',
            maxAmount: 'Up to 1.5 Cr',
        },
        {
            bank: 'Punjab National Bank',
            scheme: 'Udaan',
            maxAmount: 'Secured: Up to 1.5 Cr\nUnsecured: Up to 40 lakhs',
        },
        {
            bank: 'Bank of Baroda',
            scheme: 'Baroda Scholar Scheme',
            maxAmount: 'Up to 1.5 Cr',
        },
        {
            bank: 'Bank of India',
            scheme: 'Star Education Loan',
            maxAmount: 'Up to 1.5 Cr',
        },
    ];

    // --- Private Banks Table Data from Image ---
    const privates = [
        {
            bank: 'ICICI Bank',
            maxAmount: (
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                    <li>up to Rs 3 crore for international studies</li>
                    <li>up to Rs 1 crore for domestic educational pursuits</li>
                    <li>Collateral free: Up to 1 crore for premier institutes</li>
                </ul>
            ),
            processingFees: 'Up to 2% of the loan amount',
        },
        {
            bank: 'Axis Bank',
            maxAmount: (
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                    <li>Unsecured: Up to 75 Lakhs</li>
                    <li>Secured: No upper Limit</li>
                </ul>
            ),
            processingFees: 'Up to 2% of loan amount + GST',
        },
        {
            bank: 'HDFC Bank',
            maxAmount: (
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                    <li>Get up to Rs.1.50 lakhs as an education loan</li>
                    <li>Avail loans of up to Rs. 50 lakhs without collateral for select Institutes</li>
                </ul>
            ),
            processingFees: (
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                    <li>Up to loan amount Rs. 7,50,000: NIL</li>
                    <li>Above loan amount 7,50,000 INR: 1%</li>
                </ul>
            ),
        },
        {
            bank: 'IDFC First Bank',
            maxAmount: (
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                    <li>Secured: Up to 1.5 Cr</li>
                    <li>Unsecured: Up to 75 lakhs</li>
                </ul>
            ),
            processingFees: 'Up to 1.5% of the Loan Amount or as per any special scheme run by the bank',
        },
    ];

    // --- NBFC Table Data from Image ---
    const nbfc = [
        {
            bank: 'Avanse',
            maxAmount: 'Unsecured loan up to 1.25 Cr',
            processingFees: '1-2% of the loan amount',
        },
        {
            bank: 'InCred',
            maxAmount: 'Unsecured loan up to 80 lakhs',
            processingFees: 'Contact for more information',
        },
        {
            bank: 'Auxilo',
            maxAmount: 'Not Available\n100% Coverage',
            processingFees: '2% of the sanction loan amount or as per Sanction Letter',
        },
        {
            bank: 'Leap Finance',
            maxAmount: '100% Coverage',
            processingFees: '4%',
        },
        {
            bank: 'Prodigy Finance',
            maxAmount: '100% Tuition fees',
            processingFees: 'USD 500',
        },
        {
            bank: 'Propelled',
            maxAmount: 'Unsecured loan up to 50 Lakhs',
            processingFees: 'Contact for more information',
        },
    ];

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Loan Amount  <span className='text-gradient'> You Can Avail</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Detailed comparative analysis of public, private banks and NBFCs from whom you can get an education loan. Choose the one which is suited to your unique needs. </p>
            <p className='md:text-sm text-xs font-semibold '>Here is a detailed comparison of the Public Banks that provide educational loans to France </p>
            <p className='md:text-sm text-xs font-light '>Public banks include state bank of India, Union bank of India, PNB, Bank of Baroda and bank of India generally offers loan amount up to 1.5 crores. Here is a detailed comparison of the Public Banks that provide educational loans for France.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Loan Scheme</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Maximum Loan Amount</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {publics.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.scheme}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.maxAmount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>

            <p className='md:text-sm text-xs font-light '>Here is a detailed comparison of the Private Banks include ICICI bank, Axis bank, HDFC Bank and IDFC first bank that provide educational loans up to 3 crores for the studies in France. </p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Bank</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Maximum Amount</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Processing Fees</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {privates.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.maxAmount}</TableCell>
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
            <p className='md:text-sm text-xs font-semibold '>Here is a detailed comparison of NBFC options for international students applying for education loans to France </p>
            <p className='md:text-sm text-xs font-light '>Several NBFCs like Avanse, InCred, Auxilo, Leap Finance, Prodigy Finance and Propelled offers maximum loan amount up to 1.25 crores.</p>
            <div className="overflow-auto  max-w-[1280px] mx-auto w-full">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 650, border: '1px solid black' }}>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>NBFC</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Maximum Amount</TableCell>
                                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black', textAlign: 'center' }} className='w-1/3 md:text-sm text-xs'>Processing Fees</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {nbfc.map((row, index) => (
                                <TableRow
                                    key={row.bank}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='md:text-sm text-xs'>{row.bank}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='md:text-sm text-xs'>{row.maxAmount}</TableCell>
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
