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
    type: 'Proof Of Identity',
    applicant: ['Aadhar card', 'Voter card', 'PAN card', 'Passport', 'Driving License'],
    coApplicant: ['Aadhar card', 'Voter card', 'PAN card', 'Passport', 'Driving License'],
  },
  {
    type: 'Proof Of Address',
    applicant: ['Recent utility bill', 'Rental agreement (if applicable)'],
    coApplicant: ['Recent utility bill', 'Rental agreement (if applicable)'],
  },
  {
    type: 'Photographs',
    applicant: ['2 passport-sized photographs'],
    coApplicant: ['2 passport-sized photographs'],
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
    type: 'Cost Of Education',
    applicant: ['Statement of cost of study from the institution'],
    coApplicant: ['Not required'],
  },
  {
    type: 'Income Proof',
    applicant: ['Not required'],
    coApplicant: [
      '<span class="ml-[-1.5rem] font-bold ">For Salaried Co-applicants:</span>',
      ' Last 3 months salary slips',
      ' Form 16 / income tax return for the last 2 years',
      ' Bank Statement for the last 6 months',
      ,
      '<span class="ml-[-1.5rem] font-bold">For Self-employed Co-applicants:</span>',
      ' Business address proof',
      ' ITR for last 2 years with income computation',
      'Bank statement for the last 6 months',
    ],
  },
  {
    type: 'Affidavit/Declaration',
    applicant: ['Affidavit confirming no existing loans from other banks'],
    coApplicant: ['Not required'],
  },
  {
    type: 'Property Documents (if collateral loan)',
    applicant: ['Not required'],
    coApplicant: ['Property documents if the collateral is being offered'],
  },
];

const DocumentStudent = () => {
  return (
    <div className='px-4 md:px-10 lg:px-20'>
      <h2 className='lg:text-2xl md:text-xl text-base  font-bold text-center mt-12'> Documents Required For An  <span className='text-gradient'> Student Loan in India</span> </h2>
      <div className="overflow-auto w-full max-w-[1280px] ">
        <p className='md:text-sm  text-xs py-6 font-light ' >You will need a long list of documents to get your education loan approved. The table below has the list of documents required to take an education loan in India for both applicants and co-applicants: </p>
        <TableContainer component={Paper} className='!rounded-none'>
          <Table sx={{ minWidth: 750 }}>
            <TableHead sx={{ backgroundColor: '#640075' }}>
              <TableRow>
                {['Document Type', 'Applicant (student)', 'Co-Applicant'].map((title, i) => (
                  <TableCell
                    key={i}
                    sx={{
                      color: '#fff',
                      fontWeight: 'bold',
                      borderRight: i !== 2 ? '1px solid #000000' : 'none',
                    }}
                    className='w-1/3 md:text-sm text-xs'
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
                    border: '1px solid #000000',
                  }}
                >
                  <TableCell sx={{ border: '1px solid #000000', width: '20%' }} className='md:text-sm text-xs'>
                    <strong>{row.type}</strong>
                  </TableCell>
                  <TableCell sx={{ border: '1px solid #000000', width: '40%' }} className='md:text-sm text-xs'>
                    <ul style={{ paddingLeft: '1rem', margin: 0 }}>
                      {row.applicant.map((item, i) => (
                        <li className={row.applicant.length > 1 ? 'list-disc' : ''} key={i}>{item}</li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell sx={{ width: '40%', border: '1px solid #000000' }} className='md:text-sm text-xs'>
                    <ul style={{ paddingLeft: '1rem', margin: 0 }}>
                      {row.coApplicant.map((item, i) => (
                        item && (
                          <li
                            className={!item.includes('<span') ? 'list-disc' : ''}
                            key={i}
                            dangerouslySetInnerHTML={{ __html: item }}
                          />
                        )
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

export default DocumentStudent;
