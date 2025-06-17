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
    applicant: [
      <ul className='list-disc'> <li>Aadhar card</li> </ul>,
      <ul className='list-disc'> <li>Voter card</li> </ul>,
      <ul className='list-disc'> <li>PAN card</li> </ul>,
      <ul className='list-disc'> <li>Passport</li> </ul>,
      <ul className='list-disc'> <li>Driving License</li> </ul>,
    ],
    coApplicant: [
      <ul className='list-disc'> <li>Aadhar card</li> </ul>,
      <ul className='list-disc'> <li>Voter card</li> </ul>,
      <ul className='list-disc'> <li>PAN card</li> </ul>,
      <ul className='list-disc'> <li>Passport</li> </ul>,
      <ul className='list-disc'> <li>Driving License</li> </ul>,
    ],
  },
  {
    type: 'Proof Of Address',
    applicant: [
      <ul className='list-disc'> <li>Recent utility bill</li> </ul>,
      <ul className='list-disc'> <li>Rental agreement (if applicable)</li> </ul>,
    ],
    coApplicant: [
      <ul className='list-disc'> <li>Recent utility bill</li> </ul>,
      <ul className='list-disc'> <li>Rental agreement (if applicable)</li> </ul>,
    ],
  },
  {
    type: 'Photographs',
    applicant: ['2 passport-sized photographs'],
    coApplicant: ['2 passport-sized photographs'],
  },
  {
    type: 'Academic Records',
    applicant: [
      <ul className='list-disc'> <li>10th and 12th mark sheets</li> </ul>,
      <ul className='list-disc'> <li>Entrance exam results (if applicable)</li> </ul>,
      <ul className='list-disc'> <li>Graduation mark sheets (if applicable)</li> </ul>,
      <ul className='list-disc'> <li>College acceptance letter</li> </ul>,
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
      <ul className='list-disc py-1'> <li><strong>For Salaried Co-applicants:</strong></li> </ul>,
      <ul className='list-disc pl-3'> <li>Last 3 months salary slips</li> </ul>,
      <ul className='list-disc pl-3'> <li>Form 16 / income tax return for the last 2 years</li> </ul>,
      <ul className='list-disc pl-3'> <li>Bank Statement for the last 6 months</li> </ul>,
      <ul className='list-disc py-1'> <li><strong>For Self-employed Co-applicants:</strong></li> </ul>,
      <ul className='list-disc pl-3'> <li>Business address proof</li> </ul>,
      <ul className='list-disc pl-3'> <li>ITR for last 2 years with income computation</li> </ul>,
      <ul className='list-disc pl-3'> <li>Bank statement for the last 6 months</li> </ul>,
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

const MuiDocumentTable = () => {
  return (
    <div>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-6'> Documents Required For An  <span className='text-gradient'>Education Loan</span> </h2>
      <div className="overflow-auto w-full px-4 lg:px-20 mt-6">

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 750 }}>
            <TableHead sx={{ backgroundColor: '#640075' }}>
              <TableRow>
                {['Document Type', 'Applicant (student)', 'Co-Applicant'].map((title, i) => (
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
                    backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF',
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
                  <TableCell sx={{ width: '40%' }}>
                    <ul style={{ paddingLeft: '1rem', margin: 0 }}>
                      {row.coApplicant.map((item, i) => (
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

export default MuiDocumentTable;
