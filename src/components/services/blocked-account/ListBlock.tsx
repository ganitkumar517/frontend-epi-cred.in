import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const ListBlock = () => {

    const tableData = [
        {
          bank: 'Fintiba',
          amount: '€89',
          rate: '€4.90',
          tenure: '10 minutes to open the account. 2-4 days for the money transfer.',
          collateral: 'German partner bank',
        },
        {
          bank: 'Studely',
          amount: '€70',
          rate: '€3.90',
          tenure: '24 hours to open the account. 2-5 days for the money to transfer.',
          collateral: 'German, European and non-European banks',
        },
        {
          bank: 'Expatrio',
          amount: '€69',
          rate: '€5',
          tenure: 'Less than 24 hours to open the account. 3-5 days for the money transfer.',
          collateral: 'Belgian partner bank with German branch',
        },
        {
          bank: 'Coracle',
          amount: '€99',
          rate: '€0',
          tenure: '2-3 hours to open the account. 3-5 days for the money transfer.',
          collateral: 'Partner bank of Lemonway (France)',
        },
        {
          bank: 'ICICI',
          amount: '€150',
          rate: '€0',
          tenure: '24 hours to open the account. It takes 3-5 days for the money to be transferred.',
          collateral: 'ICICI Bank (UK)',
        },
        {
          bank: 'Kotak Mahindra',
          amount: '€0',
          rate: '€0',
          tenure: '2-4 days to open the account. 3-5 days for money transfer. ',
          collateral: 'Kotak Mahindra Bank (India)',
        },
        {
          bank: 'Remit X',
          amount: '€0',
          rate: '€4.90',
          tenure: '15 minutes to open the account. 3-5 days for the money transfer.',
          collateral: 'Lawyer Eric Neuendorff (Germany) + RemitX (Capital India)',
        }
      ];

  return (
    <div>
       <div className="mt-10">
       <h1 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
       List Of German 
 <span className='text-gradient'> Blocked Account Providers</span>
</h1>
        <p  className='lg:text-xl mxs:text-base text-sm  lg:px-20 md:px-10 px-4 mt-6'>Compare the list of German blocked account providers to figure out who suits your needs the best: </p>
        <div className="overflow-auto px-10 mt-10">
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#640075' }}>
                  {['Provider', 'Processing Fees', 'Monthly Fees', 'Processing Time', 'Banking Model'].map(
                    (header, index) => (
                      <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold' }}>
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
                    <TableCell sx={{ fontWeight: 'bold' }}>{row.bank}</TableCell>
                    <TableCell>{row.amount}</TableCell>
                    <TableCell>{row.rate}</TableCell>
                    <TableCell>{row.tenure}</TableCell>
                    <TableCell>{row.collateral}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
    </div>
  )
}

export default ListBlock
