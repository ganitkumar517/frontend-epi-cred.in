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
        type: 'ID Proof',
        applicant: ['PAN Card, Passport (mandatory for overseas studies)'],
    },
    {
        type: 'Address Proof',
        applicant: ['Passport / Voter ID / Aadhar Card / Utility Bill / Ration Card / Bank Statement'],
    },
    {
        type: 'Photographs',
        applicant: ['2 recent passport-size photos'],
    },
    {
        type: 'Application Form',
        applicant: ['Filled and signed IDFC form (provided by WeMakeScholars representative)'],
    },
    {
        type: 'Academic Records',
        applicant: [
            'Mark sheets of 10th, 12th, UG; entrance exam scores (IELTS/GRE/GMAT); admission letter',
        ],
    },
    {
        type: 'Course Details',
        applicant: ['Admission proof, course fee structure or i20 (for US institutions)'],
    },
    {
        type: 'Banking & Financials',
        applicant: ['For salaried: 1 year of salary credit statements ',
            'For self-employed: 12 months of business transactions'],
    },
];

const row = [
    {
        type: 'ID & Address Proof',
        applicant: ['Aadhar Card / PAN / Driving License / Passport / Utility Bill'],
    },
    {
        type: 'Photograph',
        applicant: ['Passport-size photo'],
    },
    {
        type: 'Income Proof (Salaried)',
        applicant: ['Last 6 months’ salary slips'],
    },
    {
        type: 'Income Proof (Self-employed)',
        applicant: ['Last 3 years’ ITRs, P&L statement, balance sheet, business address proof'],
    },
    {
        type: 'Employment Proof',
        applicant: [
            'Appointment letter or valid employment ID',
        ],
    },
    {
        type: 'Relationship Proof',
        applicant: [
            'Marriage certificate or other valid proof (if applicable)',
        ],
    },
];

const EssentialDocuments = () => {
    return (
        <div className='flex flex-col gap-6 px-4 md:px-10 lg:px-20'>
            <div>
                <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center'>  Essential Documents Required for Applying for an    <span className='text-gradient'>Education Loan with IDFC First Bank</span> </h2>
                <p className='md:text-sm text-xs  text-justify '>Students need to gather and submit the following list of documents, both for the  primary applicant and the co-applicant, for an education loan by IDFC First Bank.</p>
            </div>
            <h3 className='md:text-xl lg:text-2xl text-base   font-bold text-center'> Applicant   <span className='text-gradient'>Criteria </span> </h3>
            <div className="overflow-auto w-full max-w-[1280px]  mx-auto">

                <TableContainer component={Paper} className='!rounded-none'>
                    <Table sx={{ minWidth: 750 }}>
                        <TableHead sx={{ backgroundColor: '#640075' }}>
                            <TableRow>
                                {['Criteria ', 'Details'].map((title, i) => (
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
            <h3 className='md:text-xl lg:text-2xl text-base   font-bold text-center mt-6'> Co-Applicant   <span className='text-gradient'>Criteria </span> </h3>
            <div className="overflow-auto w-full max-w-[1280px]  mx-auto">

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
                        That is a huge list of documents you need to process. Don’t worry EpiCred is here to help you through the documentation process.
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

export default EssentialDocuments;
