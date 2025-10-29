import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const Types = () => {
    const tableData = [
        {
            type: 'Collateral',
            secured: 'Mandatory – requires collateral such as residential property, flats, shops, FDs, bonds ',
            unsecured: 'Not required – based on co-applicant’s income, borrower’s credit score, and job prospects',
        },
        {
            type: 'Type of Security',
            secured: 'Immovable assets (house, plot, flat) or liquid assets (FDs, govt. bonds, term insurance)',
            unsecured: 'N/A',
        },
        {
            type: 'Loan Amount',
            secured: 'Flexible – based on student’s financial need and collateral value',
            unsecured: 'Up to ₹45 lakhs (USA), up to ₹25 lakhs (other countries)',
        },
        {
            type: 'Interest Rate',
            secured: 'Lower – ranges from 10.25% to 11.5%',
            unsecured: 'Slightly higher – ranges from 11.5% to 12.75%',
        },
        {
            type: 'Academic Levels',
            secured: 'Covers all levels – undergraduate, postgraduate, diploma, etc.',
            unsecured: 'Mostly for Master’s degree ',
        },

    ]


    return (
        <div className='mt-16'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Explore Different Types of<span className='text-gradient'>  Education Loans by Auxilo Finserv</span>
            </h2>

            <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4 mt-6">
                <p className='md:text-sm text-xs font-light text-justify'>Auxilio Finserv provides education loan to students with feasible and flexible terms. Based on their academic needs and goals students can choose from any of the following listed options.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6 gap-5">
                    {[
                        "Domestic Education Loan for India",
                        "Abroad Education Loan",
                        "Skill Education Loans",
                        "Executive Education Loan",
                        "Education Loan Re-Finance",
                        "Privilege Loans",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <SendIcon className="text-[#1F3F77] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs font-light text-justify'>These types of loans usually differ on interest rate and loan amounts depending on collateral. Collateral is the asset or property pledged to the money lender/ banks as security for a loan. Students who are looking to opt for an education loan by Auxilo Finserv have two options they can choose from:</p>

                <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6 gap-5">
                    {[
                        "Secured Education Loan",
                        "Unsecured Education Loan",
                    ].map((text, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <SendIcon className="text-[#1F3F77] w-4 h-4 mt-0.5" />
                            <p className="md:text-sm text-xs text-[#4479CE]">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs font-light text-justify'>Here let us take a look at the features of both</p>
                <div className="w-full overflow-x-auto px-4  max-w-[1280px] mx-auto lg:px-20 mt-6">
                    <TableContainer component={Paper} className='!rounded-none'>
                        <Table sx={{ border: '1px solid black' }} aria-label="loan comparison table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: '#640075' }}>
                                    {['Loan Type', 'Secured Education Loan', 'Unsecured Education Loan'].map(
                                        (header, index) => (
                                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3 text-xs md:text-sm'>
                                                {header}
                                            </TableCell>
                                        )
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableData.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.type}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.secured}</TableCell>
                                        <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.unsecured}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </div>
        </div>
    );
};

export default Types;
