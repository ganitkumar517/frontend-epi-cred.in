import React from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from '@mui/material';

const Eligibility = () => {
    const documentTableData = [
        {
            type: 'Address Proof',
            documents: [
                'Aadhar card',
                'Valid water/electricity/LPG Bill',
                'Voters ID card',
                'Current house lease agreement',
                'Valid passport',
            ],
        },
        {
            type: 'Legal Documents for Collateral (If applying for a secured loan)',
            documents: [
                'Sale/gift/partition deed',
                'Khata certificate and extract',
                'Encumbrance Certificate (EC)',
                'Latest property tax receipt',
            ],
        },
        {
            type: 'Academic documents',
            documents: [
                '10th & 12th Mark Sheets',
                'Undergraduate (UG) or Postgraduate (PG) Mark Sheets',
                'Degree or Provisional Degree Certificate',
                'Applicable Entrance Test Scores (e.g., GRE, GMAT, TOEFL, IELTS)',
            ],
        },
        {
            type: 'Residence Proof (if owned)',
            documents: [
                'Electricity Bill',
                'Municipal Tax Receipt',
                'Share Certificate, or Title Deed (with Flat No.)',
            ],
        },
        {
            type: 'Date of Birth',
            documents: [
                'Birth Certificate',
                'Passport',
                'College Passing Certificate',
                'Driving License',
                'Aadhaar Card',
            ],
        },
    ];

    const documentTableData2 = [
        {
            type: 'Proof of Identity',
            documents: [
                'Permanent Account Number (PAN) Card ',
                'Passport',
                'Driving License',
                'Aadhaar Card',
                "Voter's ID Card"
            ],
        },
        {
            type: 'Proof of Residence/Address ',
            documents: [
                'Utility Bill (Electricity, Water, etc.)',
                'Bank Statement',
                'Rental Agreement',
                'Passport (if not used as ID)',
            ],
        },
        {
            type: 'Financial Documents ',
            documents: [
                " Latest 3 months' salary slips or salary certificate on employer's letterhead.",
                "Copy of Form 16 and Income Tax Returns (ITR) for the last 2 years.",
                'Bank account statement for the last 6 months (salary account)'
            ],
        },
        {
            type: 'For Self-Employed Co-Applicants',
            documents: [
                'Business address proof (if applicable).',
                'ITR acknowledged by the Income Tax Department for the last 2 years.',
                'TDS Certificate (Form 16A, if applicable).',
                'Bank account statement for the last 6 months'
            ],
        },

    ];
    return (
        <div className='flex flex-col justify-center gap-7 lg:px-8 px-2 mt-7'>
            <h2 className='text-[#4479CE] lg:text-4xl  md:text-xl text-base font-bold'>Eligibility and Requirements </h2>
            <h2 className='text-[#4479CE] lg:text-2xl  md:text-xl text-base font-bold'>How to Apply for a Student Loan for Studying Abroad? </h2>
            <ul className="list-disc list-inside md:text-sm text-xs text-gray-700 space-y-1 mt-2 ">
                <li className='font-bold'>Step 1: <span className='font-normal'>Research & Compare Loan Options</span></li>
                <li className='font-bold'>Step 2: <span className='font-normal'>Check Your Eligibility</span></li>
                <li className='font-bold'>Step 3: <span className='font-normal'>Gather Required Documents</span></li>
                <li className='font-bold'>Step 4: <span className='font-normal'>Submit Application & Verification Process</span></li>
            </ul>
            <h2 className='text-[#4479CE] lg:text-2xl  md:text-xl text-base font-bold'>Documents required to apply for a study abroad loan</h2>
            <p className='md:text-sm text-xs'>You will need to submit a range of documents when you apply for study abroad loan. Here, we have listed all the common documents you will have to be ready with when applying for the loan.  </p>
            <h2 className='text-[#4479CE] lg:text-2xl  md:text-xl text-base font-bold'>For applicants:</h2>
            <div className=" mt-6 xl:px-72">
                <TableContainer component={Paper} className="min-w-[600px]">
                    <Table aria-label="document table" sx={{ border: '1px solid black' }}>
                        <TableHead>
                            <TableRow className="bg-[#640075]">
                                <TableCell className="text-white font-bold" sx={{ border: '1px solid black' }}>Document Type</TableCell>
                                <TableCell className="text-white font-bold" sx={{ border: '1px solid black' }}>Documents Applicable</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {documentTableData.map((row, index) => (
                                <TableRow
                                    key={index}
                                    className={index % 2 === 0 ? 'bg-white' : 'bg-[#EFE5FF]'}
                                >
                                    <TableCell className="font-semibold" sx={{ border: '1px solid black' }}>{row.type}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>
                                        <ul className="list-disc list-inside space-y-1 text-sm">
                                            {row.documents.map((doc, i) => (
                                                <li key={i}>{doc}</li>
                                            ))}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
            <h2 className='text-[#4479CE] lg:text-2xl  md:text-xl text-base font-bold'>For Co - applicants:</h2>
            <div className=" mt-6 xl:px-72">
                <TableContainer component={Paper} className="min-w-[600px]">
                    <Table aria-label="document table" sx={{ border: '1px solid black' }}>
                        <TableHead>
                            <TableRow className="bg-[#640075]">
                                <TableCell className="text-white font-bold" sx={{ border: '1px solid black' }}>Document Type</TableCell>
                                <TableCell className="text-white font-bold" sx={{ border: '1px solid black' }}>Documents Applicable</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {documentTableData2.map((row, index) => (
                                <TableRow
                                    key={index}
                                    className={index % 2 === 0 ? 'bg-white' : 'bg-[#EFE5FF]'}
                                >
                                    <TableCell className="font-semibold" sx={{ border: '1px solid black' }}>{row.type}</TableCell>
                                    <TableCell sx={{ border: '1px solid black' }}>
                                        <ul className="list-disc list-inside space-y-1 text-sm">
                                            {row.documents.map((doc, i) => (
                                                <li key={i}>{doc}</li>
                                            ))}
                                        </ul>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </div>
    )
}

export default Eligibility
