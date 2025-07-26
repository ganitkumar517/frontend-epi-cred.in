import React from 'react'
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';


const Documents = () => {

    const tableData = [
        {
            type: 'Identity Proof',
            document: 'PAN card, Passport, Voter ID, Driver’s License, or any govt-issued photo ID',
        },
        {
            type: 'Loan Application',
            document: 'Completed and signed education loan application',
        },
        {
            type: 'Address Proof',
            document: 'Recent utility bills (electricity, water, telephone, gas), Aadhaar, or driving license',
        },
        {
            type: 'Passport Copy',
            document: 'Mandatory for international education loan applicants',
        },
        {
            type: 'Academic Records',
            document: <div>
                <p>1. 10th-grade mark sheet</p>
                <p>2. 12th-grade mark sheet</p>
                <p>3. Undergraduate results (semester-wise)</p>
            </div>,
        },
        {
            type: 'Entrance Exam Results',
            document: 'GRE, GMAT, TOEFL, IELTS, or other standardized test results',
        },
        {
            type: 'Admission Proof',
            document: 'Official or conditional offer letter from the university/college',
        },
        {
            type: 'Expense Statement',
            document: 'Breakdown of tuition, living costs, travel, insurance, etc.',
        },

    ];
    const tableData2 = [
        {
            type: 'Latest 3 Months Salary Slips',
            document: 'For salaried co-applicant or guarantor',
        },
        {
            type: 'Form 16 (Last 2 Years)',
            document: 'Issued by employer for salaried individuals',
        },
        {
            type: 'Income Tax Returns (2 Years)',
            document: 'Applicable for both salaried and self-employed, if IT payee',
        },
        {
            type: '6-Month Bank Statement',
            document: 'Of salary or primary operating account',
        },
        {
            type: 'TDS Certificate (Form 16A)',
            document: 'If applicable for additional income sources',
        },
        {
            type: 'Proof of Business Address',
            document: 'For self-employed co-applicants/guarantors',
        },
        {
            type: 'Income Documents for Self-employed',
            document: 'ITR, business proof, income declaration',
        },
        {
            type: 'Certificate of Professional Qualification',
            document: 'For doctors, CAs, architects, etc.',
        },
        {
            type: 'Net Worth Statement',
            document: 'Summary of assets & liabilities of co-applicant/guarantor',
        },
    ];

    return (
        <div className='flex flex-col justify-center items-center mt-12'>
            <div className='w-full'>
                <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
                    Essential Documents Required for Applying
                    <span className='text-gradient'>  for Education Loan with Auxilo</span>
                </h2>
                <p className='text-left w-full py-6 md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light'>
                    Applicants and Co-Borrowers for an Auxilo Finserv education loan need to submit the following documents
                </p>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Applicant’s
                <span className='text-gradient'>  Documents</span>
            </h2>
            <div className="overflow-auto w-full mx-auto max-w-[1280px] pt-6">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Document Type', 'Documents Applicable'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-xs md:text-sm'>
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
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.document}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base pt-6 font-bold text-center'>
                Co-Applicant’s
                <span className='text-gradient'>  Documents</span>
            </h2>
            <div className="overflow-auto w-full mx-auto max-w-[1280px] pt-6">
                <TableContainer component={Paper} className='!rounded-none'>
                    <Table aria-label="loan comparison table">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#640075' }}>
                                {['Document Type', 'Documents Applicable'].map(
                                    (header, index) => (
                                        <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/2 text-xs md:text-sm'>
                                            {header}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {tableData2.map((row, index) => (
                                <TableRow
                                    key={index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                                >
                                    <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }} className='text-xs md:text-sm'>{row.type}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }} className='text-xs md:text-sm'>{row.document}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <div className='w-full px-4 lg:px-20 mt-12'>
                <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        At EpiCred our financial experts will guide you through the entire financial process. Before applying for an education loan, figure out your future expenses for a hassle-free experience.
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Documents
