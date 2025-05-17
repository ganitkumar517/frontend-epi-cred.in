import React from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';


const RateBreakdown = () => {

    const tableData = [
        {
          bank: 'Education Loan Abroad',
          amount: '10% – 14% (typical)',
          rate: 'Depends on course, country, co-applicant profile, and collateral',
        },
        {
          bank: 'Education Loan in India',
          amount: '9.5% – 13.5% (typical)',
          rate: 'Varies based on institution, academic profile, and collateral',
        },
      ];

  return (
    <div className='flex flex-col justify-center items-center gap-8 mt-10'>
      <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
      
        <span className='text-gradient'>  InCred Finance Education Loan:</span> Interest Rate Breakdown
      </h2>
      <p className='text-[#3A3A3A] text-justify py-2 lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 font-light'>
      When financing your higher education, it is important to know the interest rate. InCred Finance provides education loans at competitive interest rates. 
      InCred’s education loan interest rates start from 10.75%. This will change depending on various factors and thus can go upwards. Factors like whether you are taking a secured or unsecured loan, and your academic profile matter a lot. Plus, your target university and the chosen destination are also major factors.
      </p>
      <div className="overflow-auto w-full px-4 lg:px-20">
                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650 }} aria-label="loan comparison table">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#640075' }}>
                        {['Loan Type', 'Interest Rates for India', 'Notes '].map(
                          (header, index) => (
                            <TableCell key={index} sx={{ color: '#fff', fontWeight: 'bold' }} className='w-1/3'>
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
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
              <div className="flex flex-col gap-10 lg:px-20 md:px-10 px-4 mt-10">
        <p className='md:text-base lg:text-xl text-sm font-light text-justify'>If you take secured loans, it will generally come with lower interest rates unlike unsecured ones. But the main highlight of InCred’s is that it follows a flexible approach. So, even if you do not meet certain pre-defined criteria, they offer you customized loans as well. But interest rates for this customized plan are not fix and may vary on different factors like: :</p>

        <div className="grid grid-cols-1  md:gap-10 gap-5">
    {[
      "Your academic profile ",
      "Ranking of the university where you want to study ",
      "Your choice of country and the course ",
      "Repayment capacity of the co-borrower provided by you ",
      "Employment prospects post-course completion ",
    ].map((text, index) => (
      <div key={index} className="flex items-center gap-4">
        <SendIcon className="text-[#1F3F77] mt-1" />
        <p className="md:text-base lg:text-xl text-sm">{text}</p>
      </div>
    ))}
            <p className='md:text-base lg:text-xl text-sm font-light'>Need help getting an InCred Education Loan? Contact us today for expert guidance and a hassle-free loan process</p>
  </div>
      </div>
    </div>
  )
}

export default RateBreakdown
