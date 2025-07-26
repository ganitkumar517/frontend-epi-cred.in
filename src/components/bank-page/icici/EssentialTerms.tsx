import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from '@mui/material';

const rows = [
    {
        type: 'Application Form',
        applicant: ['Completed ICICI Education Loan Application Form with signature and two passport-sized photos'],
    },
    {
        type: 'Identity Proof',
        applicant: ['Aadhaar Card ', 'PAN Card ', 'Passport (mandatory for international studies)'],
    },
    {
        type: 'Residence Proof',
        applicant: ['Aadhaar Card ', 'PAN Card ', 'Voter ID'],
    },
    {
        type: 'Academic Records',
        applicant: ['10th, 12th, and Degree mark sheets', 'Certificates of completed qualifications '],
    },
    {
        type: 'Admission Proof',
        applicant: [
            'Admission letter from the institution',
            'Cost of education or fee structure (e.g., I-20 for USA)',
        ],
    },
    {
        type: 'Standardized Test Scores',
        applicant: ['GRE, GMAT, IELTS, TOEFL, etc. (if required)'],
    },
    {
        type: 'University Details',
        applicant: ['University acceptance letter',
            'Course duration',
            'University ranking (if available)'],
    },
    {
        type: 'Financial Records',
        applicant: ['Details of any existing loans',
            'Valid student visa (if applicable)'],
    },
    {
        type: 'Insurance',
        applicant: ['Travel and medical insurance for international study (if required)'],
    },
    {
        type: 'Relationship Proof',
        applicant: ['Birth certificate, school leaving certificate, or any valid proof linking to co-applicant'],
    },
    {
        type: 'Collateral Documents (if applicable)',
        applicant: ['Title deed ',
            'Ownership proof of property or FD (varies by state)'],
    },
];

const row = [
    {
        type: 'Identity Proof',
        applicant: ['Aadhaar Card ', 'PAN Card '],
    },
    {
        type: 'Residence Proof',
        applicant: ['Aadhaar Card ', 'PAN Card ', 'Voter ID', 'Utility Bills'],
    },
    {
        type: 'Relationship Proof',
        applicant: ['Documents validating relationship with the student (birth certificate, etc.)'],
    },
    {
        type: 'Photographs',
        applicant: ['Two passport-sized photographs'],
    },
    {
        type: 'Income Proof (If Salaried)',
        applicant: [
            'Last 3 months’ salary slips ',
            'Form 16 (last 2 years) ',
            'Employer ID card ',
            'IT returns',
        ],
    },
    {
        type: 'Income Proof (If Self-Employed)',
        applicant: [
            'Last 3 years’ ITR with income computation ',
            'Business address proof ',
            'Profit & Loss Statement and Balance Sheet ',
            'Form 16A / TDS certificates',
        ],
    },
    {
        type: 'Bank Statements',
        applicant: ['Last 6 months bank statement (salaried) ',
            '1-year transaction history (self-employed)',],
    },
    {
        type: 'Asset & Liability Declaration',
        applicant: ['Self-attested Personal Net Worth Statement'],
    },
    {
        type: 'Expense Declaration',
        applicant: ['Letter confirming the co-applicant will bear additional/uncovered expenses'],
    },

    {
        type: 'Loan Liabilities',
        applicant: ['Loan statements of any existing loans (past 1 year)',],
    },
];

const EssentialTerms = () => {
    return (
        <div className='flex flex-col gap-6 px-4 md:px-10 lg:px-20'>
            <div>
                <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center'> Essential Documents Required for Applying   <span className='text-gradient'>for Education Loan with ICICI</span> </h2>
                <p className='md:text-sm text-xs  text-justify '>Both students and co-applicants need to submit the following listed documents while applying for an education loan with ICICI Bank.</p>
            </div>
            <h3 className='md:text-xl lg:text-2xl text-base   font-bold text-center'> Student  <span className='text-gradient'>Documents  </span> </h3>
            <div className="overflow-auto w-full max-w-[1280px]  mx-auto">

                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 750 }} >
                        <TableHead sx={{ backgroundColor: '#640075' }}>
                            <TableRow>
                                {['Document Type', 'Documents Applicable'].map((title, i) => (
                                    <TableCell
                                        key={i}
                                        sx={{
                                            color: '#fff',
                                            fontWeight: 'bold',
                                            border: '1px solid #000000',
                                        }}
                                        className='text-xs md:text-sm'
                                    >
                                        {title}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row, index) => (
                                <TableRow
                                    key={row.type}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF',
                                        height: 64,
                                    }}
                                >
                                    <TableCell sx={{ border: '1px solid #000000', width: '20%' }} className='text-xs md:text-sm'>
                                        <strong>{row.type}</strong>
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid #000000', width: '40%' }} className='text-xs md:text-sm'>
                                        <ul style={{ paddingLeft: '1rem', margin: 0 }}>
                                            {row.applicant.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h3 className='md:text-xl lg:text-2xl text-base   font-bold text-center mt-6'> Co-Applicant   <span className='text-gradient'>Documents  </span> </h3>
            <div className="overflow-auto w-full max-w-[1074px]  mx-auto">

                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 750 }}>
                        <TableHead sx={{ backgroundColor: '#640075' }}>
                            <TableRow>
                                {['Document Type', 'Documents Applicable'].map((title, i) => (
                                    <TableCell
                                        key={i}
                                        sx={{
                                            color: '#fff',
                                            fontWeight: 'bold',
                                            border: '1px solid #000000',
                                        }}
                                        className='text-xs md:text-sm'
                                    >
                                        {title}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {row.map((row, index) => (
                                <TableRow
                                    key={row.type}
                                    sx={{
                                        backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF',
                                        height: 64,
                                    }}
                                >
                                    <TableCell sx={{ border: '1px solid #000000', width: '20%' }} className='text-xs md:text-sm'>
                                        <strong>{row.type}</strong>
                                    </TableCell>
                                    <TableCell sx={{ border: '1px solid #000000', width: '40%' }} className='text-xs md:text-sm'>
                                        <ul style={{ paddingLeft: '1rem', margin: 0 }}>
                                            {row.applicant.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>

            <div className=' mt-12'>
                <div className=' flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        Hate spending hours on paperwork? Don’t worry, here at EpiCred we take care of everything for you. Talk to our financial experts today and start your hassle-free loan application process.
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
    );
};

export default EssentialTerms;
