import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const BestEducationLoan = () => {

  const rows = [
    {
      bank: 'State Bank of India',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>8.65% to 11.75%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Loan amount below Rs.20 lakh: No charge required</li>
          <li>Loan amount above Rs.20 lakh: Rs.10,000 (plus taxes)</li>
        </ul>
      ),
    },
    {
      bank: 'Central Bank of India',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Starting from 8.05% to 10.60%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Nil</li>
        </ul>
      ),
    },
    {
      bank: 'Canara Bank',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>9.25%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>0.50% of the loan amount up to Rs.10,000</li>
          <li>0.50% of the loan amount up to Rs.20,000</li>
        </ul>
      ),
    },
    {
      bank: 'Punjab National Bank',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>From 8.15%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Nil</li>
        </ul>
      ),
    },
    {
      bank: 'Bank of Baroda',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Starting from 9.70%</li>
        </ul>
      ),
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
      bank: 'IndusInd Bank',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Starting from 11%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Up to ₹5,000 </li>
        </ul>
      ),
    },
    {
      bank: 'HDFC Bank',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Starting from 9.50% to 14.25%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Up to 2% of the loan amount</li>
        </ul>
      ),
    },
    {
      bank: 'Axis Bank',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Starting from 10.30%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Up to ₹10,000 or 1% of the loan amount (whichever is lower)</li>
        </ul>
      ),
    },
    {
      bank: 'ICICI Bank',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Starting from Repo + 3.75%</li>
        </ul>
      ),
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Up to 2% of the loan amount</li>
        </ul>
      ),
    },
    {
      bank: 'Kotak Mahindra Bank',
      interestRate: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Starting from 10.50%</li>
        </ul>
      ),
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
    {
      bank: 'Tata Capital',
      interestRate: 'Starting from 10.99%',
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Up to 2% of the loan amount</li>
        </ul>
      ),
    },
    {
      bank: 'Eduvanz',
      interestRate: 'Starting from 9.99%',
      processingFees: (
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', margin: 0 }}>
          <li>Up to ₹5,000 or 1% of the loan amount (whichever is lower) </li>
        </ul>
      ),
    },
  ];

  return (
    <div className='flex flex-col justify-center items-center pt-16 px-4'>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center'>Best Education <span className='text-gradient'>  Loan in 2025</span> </h2>
      <h3 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A]  font-bold text-center mt-16'>Private Sector <span className='text-gradient'> Banks</span> </h3>
      <div className="overflow-auto w-full px-4 lg:px-20 mt-16">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650, border: '1px solid black' }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Name of the Bank</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Interest Rate (p.a.)</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Processing Fees</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {row.map((row, index) => (
                <TableRow
                  key={row.bank}
                  sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                >
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }}>{row.interestRate}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }}>{row.processingFees}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <h3 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center mt-16'>Public Sector <span className='text-gradient'> Banks</span> </h3>
      <div className="overflow-auto w-full px-4 lg:px-20 mt-16">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650, border: '1px solid black' }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Name of the Bank</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Interest Rate (p.a.)</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Processing Fees</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow
                  key={row.bank}
                  sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                >
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }}>{row.interestRate}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }}>{row.processingFees}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <h3 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] font-bold text-center mt-16'> <span className='text-gradient'>NBFCs</span> </h3>
      <div className="overflow-auto w-full px-4 lg:px-20 mt-16">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650, border: '1px solid black' }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#640075' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Name of the Bank</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Interest Rate (p.a.)</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', border: '1px solid black' }}>Processing Fees</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {column.map((row, index) => (
                <TableRow
                  key={row.bank}
                  sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#EFE5FF' }}
                >
                  <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }}>{row.interestRate}</TableCell>
                  <TableCell sx={{ border: '1px solid black' }}>{row.processingFees}</TableCell>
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
