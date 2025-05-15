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
    applicant: ['Passport', 'Voter ID', 'PAN card', 'Passport', 'Driving License'],
  },
  {
    type: 'Proof Of Address',
    applicant: ['Recent utility bill', 'Rental agreement (if applicable)'],
  },
  {
    type: 'Photographs',
    applicant: ['2 passport-sized photographs'],
  },
  {
    type: 'Academic Records',
    applicant: [
      '10th and 12th mark sheets',
      'Entrance exam results (if applicable)',
      'Graduation mark sheets (if applicable)',
      'College acceptance letter',
    ],
    coApplicant: ['Not required'],
  },
  {
    type: 'Loan Application',
    applicant: ['Completed education loan form'],
  },
  {
    type: 'Passport',
    applicant: ['A valid passport'],
  },
  {
    type: 'Entrance Exam Results',
    applicant: ['GMAT, GRE, TOEFL, or similar exam scores.'],
  },
  {
    type: 'Expense Statement',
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
        <h2 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center mt-10'> Essential Documents Required for   <span className='text-gradient'>Applying for Education Loan with Avanse</span> </h2>
        <p className='md:text-base text-sm lg:text-xl text-[#3A3A3A] text-justify px-4 md:px-10 lg:px-20'>The following list of documents needs to be submitted for securing an Avanse education loan</p> 
        </div>
     <h3 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center mt-10'> Applicants   <span className='text-gradient'>Documents</span> </h3>
     <div className="overflow-auto w-full px-4 lg:px-20 mt-10">

    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 750 }}>
        <TableHead sx={{ backgroundColor: '#640075' }}>
          <TableRow>
            {['Document Type', 'Applicant (student)'].map((title, i) => (
              <TableCell
                key={i}
                sx={{
                  color: '#fff',
                  fontWeight: 'bold',
                  borderRight: i !== 2 ? '1px solid #ccc' : 'none',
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
                backgroundColor: index % 2 === 0 ?'#FFFFFF' : '#EFE5FF',
                height: 64, 
              }}
            >
              <TableCell sx={{ borderRight: '1px solid #ccc', width: '20%' }}>
                <strong>{row.type}</strong>
              </TableCell>
              <TableCell sx={{ borderRight: '1px solid #ccc', width: '40%' }}>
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
