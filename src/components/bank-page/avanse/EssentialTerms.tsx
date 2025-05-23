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
    type: 'Identity Proof',
    applicant: ['PAN, Passport, Driver’s License, Voter ID, or any government-issued ID'],
  },
  {
    type: 'Loan Application',
    applicant: ['Completed education loan form'],
  },
  {
    type: '  Address Proof',
    applicant: ['Recent utility bills (telephone, electricity, water, gas), driving license, Aadhaar card.'],
  },
  {
    type: 'Passport',
    applicant: ['A valid passport'],
  },
  {
    type: 'Academic Records',
    applicant: [
      '1. 10th-grade mark sheet ',
      '2. 12th-grade mark sheet ',
      '3. Undergraduate results (semester-wise).',
    ],
    coApplicant: ['Not required'],
  },
  {
    type: 'Entrance Exam Results',
    applicant: ['GMAT, GRE, TOEFL, or similar exam scores.'],
  },
  {
    type: 'Admission Proof',
    applicant: ['Admission letter (including conditional admission).'],
  },
  {
    type: 'Expense Statement',
    applicant: ['Detailed breakdown of education expenses'],
  },
  {
    type: 'Photographs',
    applicant: ['2 recent passport-size photos'],
  },
  {
    type: 'Loan Account Statement',
    applicant: ['One-year loan account statement (if applicable)'],
  },
  {
    type: 'Bank Statement',
    applicant: ['Bank account statement of the student (if applicable)'],
  },
];

const EssentialTerms = () => {
  return (
    <div>
      <div>
        <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-10'> Essential Documents Required for   <span className='text-gradient'>Applying for Education Loan with Avanse</span> </h2>
        <p className='md:text-sm text-xs text-[#3A3A3A] text-justify px-4 md:px-10 lg:px-20'>The following list of documents needs to be submitted for securing an Avanse education loan</p>
      </div>
      <h3 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-10'> Applicants   <span className='text-gradient'>Documents</span> </h3>
      <div className="overflow-auto w-full max-w-[1074px] px-4 lg:px-20 mt-10 mx-auto">

        <TableContainer component={Paper}>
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
                  <TableCell sx={{ border: '1px solid #000000', width: '20%' }}>
                    <strong>{row.type}</strong>
                  </TableCell>
                  <TableCell sx={{ border: '1px solid #000000', width: '40%' }}>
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
    </div>
  );
};

export default EssentialTerms;
