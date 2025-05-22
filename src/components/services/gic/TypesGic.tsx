import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';

const TypesGic = () => {
    const tableData = [
        {
          bank: 'Non - Cashable GIC',
          amount: 'Funds are locked for a specific term, similar to a fixed deposit.',
          rate: 'Ideals for students who dont need immediate access to funds.',
        },
        {
          bank: 'Cashable GIC',
          amount: 'Allows withdrawal of funds at any times during the term.',
          rate: 'Suitable for students who need regular access to their money for living expenses.',
        },
        {
          bank: 'Market- Linked GIC',
          amount: 'Returns depend on market performance but guarantees the principle amount',
          rate: 'Best for students willing to take some risk for higher potential returns.',
        }
      ];
  return (
    <div className='flex flex-col justify-center items-center gap-8 '>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
      Types of 
        <span className='text-gradient'> GIC Account For Indian Students</span>
      </h2>
      <p className='text-[#3A3A3A]  text-justify py-2 md:text-sm text-xs lg:px-20 md:px-10 px-4'>
        If you are an Indian student studying in Canada, you need to have a GIC account, particularly if you are a candidate for the Student Direct Stream (SDS) program. Let us understand why it is so necessary to have a GIC account: 
      </p>
       <div className="overflow-auto w-full max-w-[980px] px-4 lg:px-20">
                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650, border: '1px solid black' }} aria-label="loan comparison table">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#640075' }}>
                        {['Types of GIC', 'Description', 'Suitability'].map(
                          (header, index) => (
                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold', border: '1px solid black' }} className='w-1/3'>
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
                          <TableCell sx={{ fontWeight: 'bold', border: '1px solid black' }}>{row.bank}</TableCell>
                          <TableCell sx={{ border: '1px solid black' }}>{row.amount}</TableCell>
                          <TableCell sx={{ border: '1px solid black' }}>{row.rate}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
    </div>
  )
}

export default TypesGic
