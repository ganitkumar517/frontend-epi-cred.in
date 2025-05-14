import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const BestEducationLoan = () => {

    const rows = [
        {
          bank: 'State Bank of India',
          interestRate: '8.65% to 11.75%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Loan amount below Rs.20 lakh: No charge required</li>
              <li>Loan amount above Rs.20 lakh: Rs.10,000 (plus taxes)</li>
            </ul>
          ),
        },
        {
          bank: 'Union Bank of India',
          interestRate: 'Need-based finance to meet the expenses will be considered taking into account margin norms ',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Loan amount upto Rs.40.00 lakh: Rs.10000.00 + applicable GST </li>
            <li>Loan amount above Rs.40.00 lakh: Rs.20000.00 + applicable GST</li>
            </ul>
          ),
        },
        {
          bank: 'Punjab National Bank',
          interestRate: 'From 8.15%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Nil</li>
            </ul>
          ),
        },
        {
          bank: 'Bank of Baroda',
          interestRate: 'Starting from 9.70%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>No processing fee charges up to Rs.7.50 lakh</li>
              <li>1% of loan amount up to Rs.10,000 for loan above Rs.7.50 lakh</li>
            </ul>
          ),
        },
      ];

    const row = [
        {
          bank: 'IDFC First Bank',
          interestRate: 'Starting from 11%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Up to 1.5% of the Loan Amount or as per any special scheme run by the bank </li>
            </ul>
          ),
        },
        {
          bank: 'HDFC Bank',
          interestRate: 'Starting from 9.50% to 14.25%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Up to 2% of the loan amount</li>
            </ul>
          ),
        },
        {
          bank: 'Axis Bank',
          interestRate: 'Starting from 10.30%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Up to ₹10,000 or 1% of the loan amount (whichever is lower)</li>
            </ul>
          ),
        },
        {
          bank: 'ICICI Bank',
          interestRate: 'Starting from Repo + 3.75%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Up to 2% of the loan amount</li>
            </ul>
          ),
        },
      ];

    const column = [
        {
          bank: 'Credila',
          interestRate: 'Starting from 10.25% to 14%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Up to 2% of the loan amount</li>
            </ul>
          ),
        },
        {
          bank: 'Avanse Financial Services',
          interestRate: 'Starting from 10.50% to 15%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Up to 1% of the loan amount</li>
            </ul>
          ),
        },
        {
          bank: 'Auxilo',
          interestRate: 'Starting from 10.75%',
          processingFees: (
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
              <li>Up to 2% of the loan amount</li>
            </ul>
          ),
        },
      ];

  return (
    <div className='flex flex-col justify-center items-center pt-8 px-4'>
      <h2 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center'>Best Education <span className='text-gradient'>  Loan in 2025</span> </h2>
      <p className='lg:text-xl md:text-base text-sm py-8 px-4 md:px-10 lg:px-20 font-light'>When it comes to taking a loan for higher studies in India, there are some popular and reliable lenders that have helped many students. In the sections below I have discussed the best from each category. </p>
      <h3 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center mt-10'>Private Sector <span className='text-gradient'> Banks</span> </h3>
      <div className="overflow-auto w-full px-4 lg:px-20 mt-10">
      <TableContainer component={Paper}>
      <Table  sx={{ minWidth: 650 }} >
        <TableHead>
          <TableRow sx={{ backgroundColor: '#640075' }}>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name of the Bank</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Interest Rate (p.a.)</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Processing Fees</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {row.map((row, index) => (
            <TableRow
              key={row.bank}
              sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
            >
              <TableCell sx={{ fontWeight: 'bold' }}>{row.bank}</TableCell>
              <TableCell>{row.interestRate}</TableCell>
              <TableCell>{row.processingFees}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
      </div>
      <h3 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center mt-10'>Public Sector <span className='text-gradient'> Banks</span> </h3>
      <div className="overflow-auto w-full px-4 lg:px-20 mt-10">
      <TableContainer component={Paper}>
      <Table  sx={{ minWidth: 650 }} >
        <TableHead>
          <TableRow sx={{ backgroundColor: '#640075' }}>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name of the Bank</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Interest Rate (p.a.)</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Processing Fees</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow
              key={row.bank}
              sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
            >
              <TableCell sx={{ fontWeight: 'bold' }}>{row.bank}</TableCell>
              <TableCell>{row.interestRate}</TableCell>
              <TableCell>{row.processingFees}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
      </div>
      <h3 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center mt-10'> <span className='text-gradient'>NBFCs</span> </h3>
      <div className="overflow-auto w-full px-4 lg:px-20 mt-10">
      <TableContainer component={Paper}>
      <Table  sx={{ minWidth: 650 }} >
        <TableHead>
          <TableRow sx={{ backgroundColor: '#640075' }}>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name of the Bank</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Interest Rate (p.a.)</TableCell>
            <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Processing Fees</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {column.map((row, index) => (
            <TableRow
              key={row.bank}
              sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
            >
              <TableCell sx={{ fontWeight: 'bold' }}>{row.bank}</TableCell>
              <TableCell>{row.interestRate}</TableCell>
              <TableCell>{row.processingFees}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
      </div>
    
    </div>
  )
}

export default BestEducationLoan
